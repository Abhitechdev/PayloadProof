import {
	compare,
	parseJson,
	generateTypeScript,
	generateZod,
	type Schema,
} from "@payloadproof/core";
import { validatePayload } from "@payloadproof/core";
self.onmessage = ({ data }) => {
	try {
		const baseline = parseJson(data.baseline) as Schema,
			candidate = parseJson(data.candidate) as Schema;
		const report =
			data.mode === "validate"
				? validatePayload(baseline, candidate)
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
		self.postMessage({ report, artifacts, generationError });
	} catch (error) {
		self.postMessage({ error: String(error) });
	}
};
