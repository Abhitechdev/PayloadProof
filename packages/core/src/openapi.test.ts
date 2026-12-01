import { describe, expect, it } from "vitest";
import { extractOpenApiSchema } from "./index.js";
describe("restricted OpenAPI extraction", () => {
	const v30 = {
		openapi: "3.0.3",
		paths: {
			"/charge": {
				post: {
					requestBody: {
						content: {
							"application/json": {
								schema: {
									type: "object",
									properties: { amount: { type: "integer", nullable: true } },
								},
							},
						},
					},
				},
			},
		},
	};
	it("normalizes 3.0 nullable request schemas", () =>
		expect(
			extractOpenApiSchema(v30, {
				role: "request",
				path: "/charge",
				method: "post",
			}),
		).toEqual({
			type: "object",
			properties: { amount: { type: ["integer", "null"] } },
		}));
	it("extracts 3.1 response schemas", () =>
		expect(
			extractOpenApiSchema(
				{
					openapi: "3.1.0",
					paths: {
						"/x": {
							get: {
								responses: {
									"200": {
										content: {
											"application/json": { schema: { type: "string" } },
										},
									},
								},
							},
						},
					},
				},
				{ role: "response", path: "/x" },
			),
		).toEqual({ type: "string" }));
	it("rejects unsupported document versions", () =>
		expect(() =>
			extractOpenApiSchema({ swagger: "2.0" }, { role: "request", path: "/x" }),
		).toThrow("Only OpenAPI"));
});
