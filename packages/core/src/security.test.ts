import { describe, expect, it } from "vitest";
import {
	compare,
	parseJson,
	generateZod,
	extractOpenApiSchema,
	type Schema,
} from "./index.js";
describe("bounded input controls", () => {
	it("decodes escaped keys before duplicate checks", () => {
		expect(() => parseJson('{"a":0,"\\u0061":1}')).toThrow("Duplicate");
		expect(parseJson('{"\\u0061":0,"b":1}')).toEqual({ a: 0, b: 1 });
	});
	it("rejects unsafe integers and numeric overflow", () => {
		for (const input of ["9007199254740993", "1e400"])
			expect(() => parseJson(input)).toThrow("precision");
	});
	it("checks encoded byte count", () =>
		expect(() => parseJson('"🧭"', 4)).toThrow("byte"));
	it("rejects remote refs, recursive refs and patterns before compilation", () => {
		for (const schema of [
			{ $ref: "https://example.invalid/schema" },
			{ $ref: "#" },
			{ pattern: "x" },
		])
			expect(compare({}, schema).status).toBe("incomplete");
		const cycle: Schema = { type: "array" };
		cycle.items = cycle;
		expect(compare({}, cycle).status).toBe("incomplete");
	});
	it("rejects invalid YAML and aliases", () => {
		for (const text of [
			"openapi: 3.1.0\nopenapi: 3.1.1",
			"openapi: 3.1.0\nx: &a 1\ny: *a",
		])
			expect(() => extractOpenApiSchema(text, { role: "request" })).toThrow(
				/YAML/,
			);
	});
	it("explicitly refuses unsupported generators", () =>
		expect(() => generateZod({ pattern: "x" })).toThrow("Unsupported"));
	it("bounds large requested witnesses", () => {
		const report = compare(
			{ type: "string", minLength: 100000000 },
			{ type: "string", minLength: 100000001 },
			"request",
		);
		expect(report.status).toBe("incomplete");
	});
});
