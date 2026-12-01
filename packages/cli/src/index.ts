#!/usr/bin/env node
import { Command, Option } from "commander";
import { readFileSync, writeFileSync, statSync } from "node:fs";
import {
	compare,
	compareObservedShapes,
	inferSchema,
	validatePayload,
	extractOpenApiSchema,
	generateTypeScript,
	generateZod,
	inferSamples,
	parseJson,
	type Schema,
	type Report,
} from "@payloadproof/core";
function read(path: string) {
	const stat = statSync(path);
	if (!stat.isFile() || stat.size > 1_000_000)
		throw Error("Expected file up to 1 MB");
	return readFileSync(path, "utf8");
}
const json = (path: string) => parseJson(read(path)) as Schema;
function show(report: Report, machine: boolean) {
	console.log(
		machine
			? JSON.stringify(report, null, 2)
			: report.findings
					.map((f) => f.severity + " " + f.id + " " + f.path + " " + f.message)
					.join("\n") || "SAFE",
	);
	process.exitCode =
		report.status === "pass" ? 0 : report.status === "incomplete" ? 3 : 1;
}
const cli = new Command()
	.name("payloadproof")
	.version("0.1.0-rc.1")
	.exitOverride();
cli
	.command("compare <baseline> <candidate>")
	.addOption(
		new Option("-d, --direction <direction>")
			.choices(["request", "response"])
			.default("response"),
	)
	.option("--json")
	.action((a, b, o) => show(compare(json(a), json(b), o.direction), o.json));
cli
	.command("samples <baseline> <candidate>")
	.option("--json")
	.action((a, b, o) =>
		show(
			compareObservedShapes(
				inferSchema(json(a)),
				inferSchema(json(b)),
				"response",
			),
			o.json,
		),
	);
cli
	.command("validate <schema> <payload>")
	.option("--json")
	.action((a, b, o) => show(validatePayload(json(a), json(b)), o.json));
cli.command("infer <payloads...>").action((paths: string[]) => {
	if (paths.length > 16) throw Error("Inference supports up to 16 files");
	console.log(JSON.stringify(inferSamples(paths.map(json)), null, 2));
});
cli
	.command("generate <kind> <schema>")
	.option("-n, --name <name>", "Type name", "Payload")
	.option("-o, --output <path>")
	.action((kind, path, o) => {
		if (!["typescript", "zod"].includes(kind))
			throw Error("Expected typescript or zod");
		const result = (kind === "zod" ? generateZod : generateTypeScript)(
			json(path),
			o.name,
		);
		if (o.output) writeFileSync(o.output, result, { flag: "wx" });
		else console.log(result);
	});
cli
	.command("openapi <baseline> <candidate>")
	.option("--path <path>")
	.option("--webhook <name>", "OpenAPI 3.1 webhook name")
	.option("--method <method>", "Method", "get")
	.addOption(
		new Option("--role <role>")
			.choices(["request", "response", "webhook"])
			.default("response"),
	)
	.option("--status <status>", "Status", "200")
	.option("--json")
	.action((a, b, o) => {
		if (o.role === "webhook" ? !o.webhook || o.path : !o.path || o.webhook)
			throw Error(
				"Select a webhook name or operation path for the chosen role",
			);
		show(
			compare(
				extractOpenApiSchema(read(a), { ...o, role: o.role }),
				extractOpenApiSchema(read(b), { ...o, role: o.role }),
				o.role === "webhook" ? "response" : o.role,
			),
			o.json,
		);
	});
try {
	cli.parse();
} catch (error) {
	if ((error as { exitCode?: number }).exitCode !== 0) {
		console.error("Invalid input or execution error");
		process.exitCode = 2;
	}
}
