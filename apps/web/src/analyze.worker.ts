import {
	compare,
	extractOpenApiSchema,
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
		const openapi = data.mode === "openapi";
		const read = (text: string) =>
			openapi ? extractOpenApiSchema(text, data.selection) : parseJson(text);
		function input(text: string, label: string) {
			try {
				return read(text);
			} catch (error) {
				throw new Error(
					label +
						" — " +
						(error instanceof Error ? error.message : String(error)),
				);
			}
		}
		const left = input(data.baseline, "Baseline input"),
			right = input(data.candidate, "Candidate input");
		const direction = openapi
			? data.selection.role === "request"
				? "request"
				: "response"
			: data.direction;
		const samples = data.mode === "samples";
		const baseline = samples ? inferSchema(left) : (left as Schema);
		const candidate = samples ? inferSchema(right) : (right as Schema);
		const report = samples
			? compareObservedShapes(baseline, candidate, data.direction)
			: data.mode === "validate"
				? validatePayload(baseline, right)
				: compare(baseline, candidate, direction);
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
		if ((data.mode === "compare" || openapi) && report.status === "fail") {
			const proofs = report.findings.filter((f) => Object.hasOwn(f, "proof"));
			const expected = {
				baseline: direction === "request",
				candidate: direction === "response",
			};
			artifacts["regression.json"] = JSON.stringify(
				{
					direction,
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
				direction === "request"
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
