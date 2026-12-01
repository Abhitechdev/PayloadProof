import AjvModule from "ajv";
import { describe, expect, it } from "vitest";
import { EventSchema } from "./generated-parity.js";
import { generateTypeScript, generateZod } from "./index.js";
const schema = {
	type: "object",
	properties: {
		id: { type: "integer" },
		status: { type: "string", enum: ["paid", "refunded"] },
		note: { type: "string" },
	},
	required: ["id", "status"],
	additionalProperties: false,
};
const Ajv = AjvModule as unknown as new (
	options: object,
) => { compile: (input: object) => (value: unknown) => boolean };
describe("generator parity", () => {
	it("emits stable TypeScript and Zod artifacts", () => {
		expect(generateTypeScript(schema, "Event")).toContain('"id": number');
		expect(generateZod(schema, "Event")).toContain(
			'z.enum(["paid", "refunded"])',
		);
	});
	it("agrees with AJV for the supported fixture", () => {
		const validate = new Ajv({ strict: false }).compile(schema);
		for (const value of [
			{ id: 1, status: "paid" },
			{ id: 1.5, status: "paid" },
			{ id: 1, status: "other" },
			{ id: 1, status: "refunded", note: "ok" },
		])
			expect(EventSchema.safeParse(value).success).toBe(validate(value));
	});
});
