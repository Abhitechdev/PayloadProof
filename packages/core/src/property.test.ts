import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { compare } from "./index.js";

describe("deterministic compatibility properties", () => {
	it("is deterministic and safe for equivalent enum orderings", () => {
		fc.assert(
			fc.property(
				fc.uniqueArray(fc.string({ minLength: 1, maxLength: 8 }), {
					minLength: 1,
					maxLength: 6,
				}),
				(values) => {
					const left = { type: "string", enum: values };
					const right = { type: "string", enum: [...values].reverse() };
					expect(compare(left, right, "request")).toEqual(
						compare(left, right, "request"),
					);
					expect(compare(left, right, "request").status).toBe("pass");
					expect(compare(left, right, "response").status).toBe("pass");
				},
			),
			{ numRuns: 30 },
		);
	});
	it("finds every generated response enum expansion", () => {
		fc.assert(
			fc.property(
				fc.uniqueArray(fc.string({ minLength: 1, maxLength: 8 }), {
					minLength: 1,
					maxLength: 5,
				}),
				fc.string({ minLength: 1, maxLength: 8 }),
				(base, addition) => {
					fc.pre(!base.includes(addition));
					const report = compare(
						{ type: "string", enum: base },
						{ type: "string", enum: [...base, addition] },
						"response",
					);
					expect(report.status).toBe("fail");
					expect(
						report.findings.some(
							(f) => f.id === "PP-ENUM" && f.proof === addition,
						),
					).toBe(true);
				},
			),
			{ numRuns: 100 },
		);
	});
});
