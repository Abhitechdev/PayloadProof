export { compare, validatePayload } from "./analysis.js";
export { extractOpenApiSchema, type OpenApiSelection } from "./openapi.js";

export type Direction = "request" | "response";
export type Severity = "BREAKING" | "WARNING" | "SAFE" | "INCOMPLETE";
export interface Finding {
	id: string;
	severity: Severity;
	path: string;
	message: string;
	proof?: unknown;
}
export interface Report {
	direction: Direction;
	findings: Finding[];
	status: "pass" | "fail" | "incomplete";
}
export type Schema = Record<string, unknown>;

export { parseJson } from "./parse.js";
export function inferSchema(value: unknown): Schema {
	return inferSamples([value]);
}

export function inferSamples(samples: readonly unknown[]): Schema {
	if (!samples.length) return {};
	const types = new Set<string>();
	const items: unknown[] = [];
	const fields = new Map<string, unknown[]>();
	for (const value of samples) {
		if (Array.isArray(value)) {
			types.add("array");
			for (const element of value) items.push(element);
		} else if (value !== null && typeof value === "object") {
			types.add("object");
			for (const [name, field] of Object.entries(value)) {
				if (!fields.has(name)) fields.set(name, []);
				fields.get(name)!.push(field);
			}
		} else {
			types.add(
				value === null
					? "null"
					: Number.isInteger(value)
						? "integer"
						: typeof value,
			);
		}
	}
	if (types.has("number")) types.delete("integer");
	const list = [...types].sort();
	const schema: Schema = { type: list.length === 1 ? list[0] : list };
	if (types.has("array")) schema.items = inferSamples(items);
	if (types.has("object")) {
		schema.properties = Object.fromEntries(
			[...fields.keys()]
				.sort()
				.map((name) => [name, inferSamples(fields.get(name)!)]),
		);
		schema.additionalProperties = true;
	}
	return schema;
}

export { generateTypeScript, generateZod } from "./generate.js";

export function compareObservedShapes(
	baseline: Schema,
	candidate: Schema,
	direction: Direction,
): Report {
	const same = JSON.stringify(baseline) === JSON.stringify(candidate);
	return {
		direction,
		status: "incomplete",
		findings: [
			{
				id: "PP-SAMPLES",
				path: "$",
				severity: "WARNING",
				message: same
					? "Observed shapes match. Supply contracts to verify compatibility."
					: "Observed shapes differ. Inspect the inferred schemas and supply contracts to verify compatibility.",
			},
		],
	};
}
