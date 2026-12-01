import {
	compare,
	compareObservedShapes,
	parseJson,
	generateTypeScript,
	generateZod,
	inferSchema,
	type Schema,
} from "@payloadproof/core";
import { validatePayload } from "@payloadproof/core";
self.onmessage = ({ data }) => {
	try {
		const left = parseJson(data.baseline),
			right = parseJson(data.candidate);
		const samples = data.mode === "samples";
		const baseline = samples ? inferSchema(left) : (left as Schema);
		const candidate = samples ? inferSchema(right) : (right as Schema);
		const report = samples
			? compareObservedShapes(baseline, candidate, data.direction)
			: data.mode === "validate"
				? validatePayload(baseline, right)
				: compare(baseline, candidate, data.direction);
		const schema = data.mode === "validate" ? baseline : candidate;
		const artifacts: Record<string, string> = {};
		let generationError = "";
		try {
			artifacts["contract.ts"] = generateTypeScript(schema);
			artifacts["validator.ts"] = generateZod(schema);
		} catch (error) {
			generationError = String(error);
		}
		artifacts["report.json"] = JSON.stringify(report, null, 2);
		if (samples) {
			artifacts["baseline.inferred.json"] = JSON.stringify(baseline, null, 2);
			artifacts["candidate.inferred.json"] = JSON.stringify(candidate, null, 2);
		}
		if (data.mode === "compare" && report.status === "fail") {
			const proofs = report.findings.filter((f) => Object.hasOwn(f, "proof"));
			const expected = {
				baseline: data.direction === "request",
				candidate: data.direction === "response",
			};
			artifacts["regression.json"] = JSON.stringify(
				{
					direction: data.direction,
					baseline,
					candidate,
					cases: proofs.map((f) => ({
						rule: f.id,
						path: f.path,
						payload: f.proof,
						expected,
					})),
				},
				null,
				2,
			);
			const change =
				data.direction === "request"
					? "keep accepting the recorded request"
					: "keep the emitted response readable by the existing consumer";
			artifacts["migration.txt"] = proofs
				.map(
					(f) =>
						"[ ] " +
						f.id +
						" at " +
						f.path +
						" — " +
						change +
						". Replay the corresponding regression.json case.",
				)
				.join("\n");
		}
		self.postMessage({ report, artifacts, generationError });
	} catch (error) {
		self.postMessage({ error: String(error) });
	}
};
