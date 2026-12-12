import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
	mkdtempSync,
	writeFileSync,
	readFileSync,
	unlinkSync,
	rmdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [
	cliEntry = "packages/cli/dist/index.js",
	actionEntry = "packages/github-action/dist/index.js",
] = process.argv.slice(2);
const dir = mkdtempSync(join(tmpdir(), "PayloadProof café 統合 "));
const file = join(dir, "candidate.json"),
	generated = join(dir, "out.ts");
const cli = (...args) =>
	spawnSync(process.execPath, [cliEntry, ...args], {
		encoding: "utf8",
		timeout: 8000,
	});
try {
	for (const [candidate, code] of [
		['{"type":"string","enum":["paid"]}', 0],
		['{"type":"number"}', 1],
		["{", 2],
		['{"pattern":"a"}', 3],
	]) {
		for (const ending of ["\n", "\r\n"]) {
			// Insert the requested line ending just after the fixture's opening brace.
			writeFileSync(file, ["{", candidate.slice(1), ""].join(ending));
			assert.equal(cli("compare", "fixtures/baseline.json", file).status, code);
			const action = spawnSync(process.execPath, [actionEntry], {
				env: {
					...process.env,
					INPUT_BASELINE: "fixtures/baseline.json",
					INPUT_CANDIDATE: file,
					INPUT_DIRECTION: "response",
				},
				encoding: "utf8",
				timeout: 8000,
			});
			assert.equal(action.status, code, action.stderr);
		}
	}
	for (const flag of ["--help", "--version"]) assert.equal(cli(flag).status, 0);
	const hook = (type) =>
		JSON.stringify({
			openapi: "3.1.0",
			webhooks: {
				event: {
					post: {
						requestBody: {
							content: { "application/json": { schema: { type } } },
						},
					},
				},
			},
		});
	writeFileSync(file, hook("integer"));
	writeFileSync(generated, hook("number"));
	const delivery = cli(
		"openapi",
		file,
		generated,
		"--role",
		"webhook",
		"--webhook",
		"event",
		"--json",
	);
	assert.equal(delivery.status, 1, delivery.stderr);
	assert.equal(JSON.parse(delivery.stdout).direction, "response");
	unlinkSync(generated);
	writeFileSync(file, '"paid"');
	assert.equal(cli("samples", file, file, "--json").status, 3);
	assert.equal(cli("validate", "fixtures/baseline.json", file).status, 0);
	assert.equal(JSON.parse(cli("infer", file).stdout).type, "string");
	assert.equal(
		cli("generate", "typescript", "fixtures/baseline.json", "-o", generated)
			.status,
		0,
	);
	const original = readFileSync(generated, "utf8");
	assert.equal(
		cli("generate", "zod", "fixtures/baseline.json", "-o", generated).status,
		2,
	);
	assert.equal(readFileSync(generated, "utf8"), original);
	console.log(
		"CLI and Action exits 0/1/2/3 passed. CLI help, version, inference, validation and exclusive output passed.",
	);
} finally {
	for (const p of [file, generated]) {
		try {
			unlinkSync(p);
		} catch (e) {
			if (e.code !== "ENOENT") throw e;
		}
	}
	rmdirSync(dir);
}
