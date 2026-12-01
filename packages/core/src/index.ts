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
	if (value === null) return { type: "null" };
	if (Array.isArray(value))
		return { type: "array", items: value.length ? inferSchema(value[0]) : {} };
	if (typeof value === "object") {
		const o = value as Record<string, unknown>;
		return {
			type: "object",
			properties: Object.fromEntries(
				Object.entries(o).map(([k, v]) => [k, inferSchema(v)]),
			),
			additionalProperties: true,
		};
	}
	return {
		type:
			typeof value === "number" && Number.isInteger(value)
				? "integer"
				: typeof value,
	};
}

export { generateTypeScript, generateZod } from "./generate.js";
