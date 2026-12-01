import { appendFileSync, readFileSync, statSync } from "node:fs";
import {
	compare,
	parseJson,
	type Schema,
	type Direction,
} from "@payloadproof/core";

function contract(path?: string) {
	if (!path || !statSync(path).isFile() || statSync(path).size > 1_000_000)
		throw Error("Invalid input file");
	return parseJson(readFileSync(path, "utf8")) as Schema;
}
try {
	const report = compare(
		contract(process.env.INPUT_BASELINE),
		contract(process.env.INPUT_CANDIDATE),
		(process.env.INPUT_DIRECTION || "response") as Direction,
	);
	const message =
		"PayloadProof " +
		report.status +
		" (" +
		report.findings.length +
		" findings)";
	console.log(message);
	if (process.env.GITHUB_STEP_SUMMARY)
		appendFileSync(process.env.GITHUB_STEP_SUMMARY, message + "\n");
	process.exitCode =
		report.status === "pass" ? 0 : report.status === "fail" ? 1 : 3;
} catch {
	console.error(
		"PayloadProof could not read or analyze the supplied contracts.",
	);
	process.exitCode = 2;
}
