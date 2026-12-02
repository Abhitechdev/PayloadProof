import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compare, validatePayload } from "../packages/core/dist/index.js";

const cases = JSON.parse(
	readFileSync("fixtures/evaluation/scenarios.json", "utf8"),
);
for (const { id, baseline, candidate, direction, expected, example } of cases) {
	const report = compare(baseline, candidate, direction);
	assert.equal(report.status, expected === "breaking" ? "fail" : expected, id);
	if (expected !== "breaking") continue;
	const [source, receiver] =
		direction === "request" ? [baseline, candidate] : [candidate, baseline];
	const findings = report.findings.filter(
		(finding) => finding.severity === "BREAKING",
	);
	assert.ok(findings.length, id);
	for (const payload of [
		example,
		...findings.map((finding) => finding.proof),
	]) {
		assert.equal(validatePayload(source, payload).status, "pass", id);
		assert.equal(validatePayload(receiver, payload).status, "fail", id);
	}
}
console.log(
	`External evaluation passed for ${cases.length} separately labeled scenarios.`,
);
