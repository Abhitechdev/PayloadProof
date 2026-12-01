import { expect, it } from "vitest";
import { compare, extractOpenApiSchema } from "./index.js";
function document(version: string, schema: object) {
	return {
		openapi: version,
		paths: {
			"/event": {
				post: { requestBody: { content: { "application/json": { schema } } } },
			},
		},
	};
}
const selection = { path: "/event", method: "post", role: "request" } as const;
it("rejects malformed 3.0 schema nodes before normalization and preserves explicit non-nullability", () => {
	for (const schema of [
		{ properties: { id: false } },
		{ items: [{}] },
		{ properties: [] },
		{ type: ["integer", "null"] },
		{ type: "null" },
	]) {
		expect(() =>
			extractOpenApiSchema(document("3.0.3", schema), selection),
		).toThrow();
	}
	expect(
		extractOpenApiSchema(
			document("3.0.3", { type: "integer", nullable: false }),
			selection,
		),
	).toEqual({ type: "integer" });
});
it("rejects a custom document dialect and lossy YAML numbers", () => {
	expect(() =>
		extractOpenApiSchema(
			{ ...document("3.1.0", {}), jsonSchemaDialect: "urn:custom" },
			selection,
		),
	).toThrow("dialect");
	expect(() =>
		extractOpenApiSchema("openapi: 3.1.0\nx: 0.10000000000000001", selection),
	).toThrow("precision");
});
it("preserves the JSON language across a 3.0 to 3.1 nullable migration", () => {
	const old = extractOpenApiSchema(
		document("3.0.3", { type: "integer", nullable: true }),
		selection,
	);
	const next = extractOpenApiSchema(
		document("3.1.0", { type: ["integer", "null"] }),
		selection,
	);
	expect(compare(old, next, "request")).toEqual({
		direction: "request",
		status: "pass",
		findings: [],
	});
	const narrowed = extractOpenApiSchema(
		document("3.1.0", { type: "integer" }),
		selection,
	);
	expect(compare(old, narrowed, "request").findings[0].proof).toBe(null);
});
it("extracts a webhook delivery body independently of its acknowledgement", () => {
	const operation = {
		requestBody: {
			content: { "application/json": { schema: { type: "integer" } } },
		},
		responses: {
			"200": {
				content: { "application/json": { schema: { type: "boolean" } } },
			},
		},
	};
	expect(
		extractOpenApiSchema(
			{ openapi: "3.1.0", webhooks: { charge: { post: operation } } },
			{ role: "webhook", webhook: "charge" },
		),
	).toEqual({ type: "integer" });
});
