import { isAlias, isScalar, parseDocument, visit } from "yaml";
import { parseJson } from "./parse.js";
import type { Schema } from "./index.js";

export interface OpenApiSelection {
	path?: string;
	method?: string;
	role: "request" | "response" | "webhook";
	status?: string;
	mediaType?: string;
	webhook?: string;
}

/** Extracts inline JSON media schemas from a deliberately restricted OpenAPI 3.0/3.1 subset. */
export function extractOpenApiSchema(
	input: string | Record<string, unknown>,
	selection: OpenApiSelection,
): Schema {
	const doc = typeof input === "string" ? parseOpenApi(input) : input;
	const version = doc.openapi;
	if (
		doc.jsonSchemaDialect !== undefined &&
		doc.jsonSchemaDialect !== "https://spec.openapis.org/oas/3.1/dialect/base"
	)
		throw Error("Unsupported OpenAPI schema dialect");
	if (typeof version !== "string" || !/^3\.[01]\.\d+$/.test(version))
		throw new Error("Only OpenAPI 3.0.x and 3.1.x are supported.");
	let operation: Record<string, unknown> | undefined;
	if (selection.role === "webhook") {
		if (!version.startsWith("3.1."))
			throw Error("Webhooks require OpenAPI 3.1");
		const hooks = doc.webhooks as Record<string, unknown> | undefined;
		const hook = hooks?.[selection.webhook ?? ""] as
			| Record<string, unknown>
			| undefined;
		operation = hook?.["post"] as Record<string, unknown> | undefined;
	} else {
		const item = (doc.paths as Record<string, unknown> | undefined)?.[
			selection.path ?? ""
		] as Record<string, unknown> | undefined;
		operation = item?.[(selection.method ?? "get").toLowerCase()] as
			| Record<string, unknown>
			| undefined;
	}
	if (!operation) throw new Error("Selected OpenAPI operation was not found.");
	const content =
		selection.role !== "response"
			? ((operation.requestBody as Record<string, unknown> | undefined)
					?.content as Record<string, unknown> | undefined)
			: ((
					(operation.responses as Record<string, unknown> | undefined)?.[
						selection.status ?? "200"
					] as Record<string, unknown> | undefined
				)?.content as Record<string, unknown> | undefined);
	const media = content?.[selection.mediaType ?? "application/json"] as
		| Record<string, unknown>
		| undefined;
	const schema = media?.schema as Schema | undefined;
	if (!schema)
		throw new Error("Selected operation has no inline JSON media schema.");
	return version.startsWith("3.0.") ? normalize30(schema) : schema;
}
function parseOpenApi(text: string): Record<string, unknown> {
	if (new TextEncoder().encode(text).length > 1_000_000)
		throw Error("OpenAPI input too large");
	const doc = parseDocument(text, { uniqueKeys: true });
	if (doc.errors.length || doc.warnings.length)
		throw Error("Invalid YAML document");
	let count = 0;
	visit(doc, (_key, node, path) => {
		if (++count > 20000 || path.length > 100 || isAlias(node))
			throw Error("YAML input outside limits");
		if (isScalar(node) && typeof node.value === "number") {
			if (!node.source || parseJson(node.source) !== node.value)
				throw Error("Unsupported YAML numeric scalar");
		}
	});
	const value = parseJson(JSON.stringify(doc.toJS({ maxAliasCount: 0 })));
	if (!value || typeof value !== "object" || Array.isArray(value))
		throw Error("Expected OpenAPI object");
	return value as Record<string, unknown>;
}
function normalize30(schema: Schema): Schema {
	if (!schema || typeof schema !== "object" || Array.isArray(schema))
		throw Error("Expected an OpenAPI 3.0 Schema Object");
	if (
		schema.type !== undefined &&
		(typeof schema.type !== "string" || schema.type === "null")
	)
		throw Error("Expected a single OpenAPI 3.0 type");
	if (
		schema.properties !== undefined &&
		(!schema.properties ||
			typeof schema.properties !== "object" ||
			Array.isArray(schema.properties))
	)
		throw Error("Expected an OpenAPI properties object");
	const out: Schema = {};
	for (const [key, value] of Object.entries(schema)) {
		if (key === "nullable" && typeof value === "boolean") continue;
		if (key === "type" && schema.nullable === true) out.type = [value, "null"];
		else if (key === "properties" && value && typeof value === "object")
			out.properties = Object.fromEntries(
				Object.entries(value as Record<string, unknown>).map(
					([name, child]) => [name, normalize30(child as Schema)],
				),
			);
		else if (key === "items") out.items = normalize30(value as Schema);
		else out[key] = value;
	}
	return out;
}
