import { describe, expect, it } from "vitest";
import {
	compare,
	generateTypeScript,
	inferSamples,
	parseJson,
	validatePayload,
} from "./index.js";
describe("directional compatibility", () => {
	it("inference covers every observed nested array item and keeps object fields optional", () => {
		const samples = [{ tags: [1, "a"] }, { tags: [null, 0.5] }, {}];
		const inferred = inferSamples(samples);
		expect(inferred).toEqual({
			type: "object",
			properties: {
				tags: { type: "array", items: { type: ["null", "number", "string"] } },
			},
			additionalProperties: true,
		});
		for (const value of samples)
			expect(validatePayload(inferred, value).status).toBe("pass");
	});
	it("reports a rejected payload without a two-contract witness", () => {
		const report = validatePayload({ type: "integer" }, "amount");
		expect(report.status).toBe("fail");
		expect(report.findings[0]).not.toHaveProperty("proof");
	});
	it("proves a response enum expansion breaks old consumers", () => {
		const r = compare(
			{ type: "string", enum: ["paid"] },
			{ type: "string", enum: ["paid", "refunded"] },
			"response",
		);
		expect(r.status).toBe("fail");
		expect(r.findings[0].proof).toBe("refunded");
	});
	it("proves a request property requirement breaks clients", () => {
		const r = compare(
			{ type: "object", properties: { a: { type: "string" } } },
			{
				type: "object",
				properties: { a: { type: "string" } },
				required: ["a"],
			},
			"request",
		);
		expect(r.status).toBe("fail");
	});
	it("fails closed for compositions", () =>
		expect(compare({ oneOf: [] }, { type: "string" }).status).toBe(
			"incomplete",
		));
	it("generates named interfaces", () =>
		expect(
			generateTypeScript(
				{
					type: "object",
					properties: { id: { type: "integer" } },
					required: ["id"],
				},
				"Event",
			),
		).toContain("interface Event"));
	it("proves integer to number response widening breaks old consumers", () =>
		expect(
			compare({ type: "integer" }, { type: "number" }, "response").status,
		).toBe("fail"));
	it("proves number to integer response narrowing is compatible", () =>
		expect(
			compare({ type: "number" }, { type: "integer" }, "response").status,
		).toBe("pass"));
	it("proves request numeric minimum tightening", () => {
		const r = compare(
			{ type: "number", minimum: 1 },
			{ type: "number", minimum: 2 },
			"request",
		);
		expect(r.findings[0].severity).toBe("BREAKING");
		expect(r.findings[0].proof).toBe(1);
	});
	it("proves response requiredness removal", () => {
		const s = {
			type: "object",
			properties: { id: { type: "integer" } },
			required: ["id"],
		};
		const r = compare(s, { ...s, required: [] }, "response");
		expect(r.status).toBe("fail");
	});
	it("proves closed-to-open response objects", () => {
		const s = {
			type: "object",
			properties: { id: { type: "integer" } },
			required: ["id"],
			additionalProperties: false,
		};
		const r = compare(s, { ...s, additionalProperties: true }, "response");
		expect(r.status).toBe("fail");
	});
	it("handles nested array enum expansion", () => {
		const r = compare(
			{ type: "array", items: { type: "string", enum: ["a"] } },
			{ type: "array", items: { type: "string", enum: ["a", "b"] } },
			"response",
		);
		expect(r.status).toBe("fail");
	});
	it("fails closed for duplicate JSON keys", () =>
		expect(() => parseJson('{"a":1,"a":2}')).toThrow("Duplicate"));
	it("fails closed for unsafe JSON keys", () =>
		expect(() => parseJson('{"__proto__":{}}')).toThrow("Unsafe"));
	it("rejects overly deep JSON", () =>
		expect(() =>
			parseJson("[".repeat(4) + "0" + "]".repeat(4), 1_000_000, 3),
		).toThrow("nesting"));
	it("rejects oversized JSON", () =>
		expect(() => parseJson('{"x":"12345"}', 10)).toThrow("1 MB"));
	it("proves optional property addition against a closed response baseline", () => {
		const old = {
			type: "object",
			properties: { id: { type: "integer" } },
			required: ["id"],
			additionalProperties: false,
		};
		const next = {
			type: "object",
			properties: { id: { type: "integer" }, note: { type: "string" } },
			required: ["id"],
			additionalProperties: false,
		};
		const r = compare(old, next, "response");
		expect(r.status).toBe("fail");
		expect(r.findings[0].proof).toEqual({ id: 1, note: "x" });
	});
	it("proves removed property against a closed request candidate", () => {
		const old = {
			type: "object",
			properties: { id: { type: "integer" }, note: { type: "string" } },
			required: ["id"],
			additionalProperties: false,
		};
		const next = {
			type: "object",
			properties: { id: { type: "integer" } },
			required: ["id"],
			additionalProperties: false,
		};
		expect(compare(old, next, "request").status).toBe("fail");
	});
	it("emits a complete nested witness", () => {
		const old = {
			type: "object",
			properties: {
				event: {
					type: "object",
					properties: { status: { type: "string", enum: ["paid"] } },
					required: ["status"],
				},
			},
			required: ["event"],
		};
		const next = {
			type: "object",
			properties: {
				event: {
					type: "object",
					properties: {
						status: { type: "string", enum: ["paid", "refunded"] },
					},
					required: ["status"],
				},
			},
			required: ["event"],
		};
		const r = compare(old, next, "response");
		expect(r.findings[0].proof).toEqual({ event: { status: "refunded" } });
	});
	it("rejects unsafe generated names", () =>
		expect(() => generateTypeScript({ type: "string" }, "Event;evil")).toThrow(
			"safe TypeScript",
		));
});
