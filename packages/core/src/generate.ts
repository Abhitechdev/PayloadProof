import { Ajv } from "ajv";
import { checkSubset } from "./analysis.js";
import type { Schema } from "./index.js";

function prepare(schema: Schema, name: string) {
	if (
		!/^[a-z_$][a-z0-9_$]*$/i.test(name) ||
		new Set(
			"z Array class default export import function let var const enum extends implements interface new return super this type typeof void number string boolean unknown never any null true false delete await yield case do for while switch break else catch finally debugger in instanceof throw try with static package private protected public arguments eval".split(
				" ",
			),
		).has(name)
	)
		throw Error("Use a safe TypeScript declaration name.");
	checkSubset(schema);
	new Ajv({ strict: false }).compile(schema);
}
function render(s: Schema, z: boolean): string {
	const json = (x: unknown) => JSON.stringify(x);
	const branches = Array.isArray(s.type) ? [...s.type].sort() : [s.type];
	if (Array.isArray(s.enum)) {
		const validate = new Ajv({ strict: false }).compile(s);
		const choices = s.enum.filter((x) => validate(x));
		if (!choices.length) return z ? "z.never()" : "never";
		if (z && choices.every((x) => typeof x === "string"))
			return "z.enum([" + choices.map(json).join(", ") + "])";
		return z
			? "z.literal([" + choices.map(json).join(", ") + "])"
			: choices.map(json).join(" | ");
	}
	const parts = branches.map((type) => {
		if (type === "object") {
			const properties = (s.properties as Record<string, Schema>) ?? {};
			const required = new Set((s.required as string[]) ?? []);
			if ([...required].some((k) => !Object.hasOwn(properties, k)))
				throw Error("Generation incomplete for undeclared required properties");
			const fields = Object.keys(properties)
				.sort()
				.map((k) => {
					const expression = render(properties[k], z);
					return (
						json(k) +
						(!z && !required.has(k) ? "?" : "") +
						": " +
						expression +
						(z && !required.has(k) ? ".optional()" : "")
					);
				});
			return z
				? (s.additionalProperties === false
						? "z.strictObject"
						: "z.looseObject") +
						"({" +
						fields.join(", ") +
						"})"
				: "{" + fields.join("; ") + "}";
		}
		if (type === "array") {
			const child = render((s.items ?? {}) as Schema, z);
			return z
				? "z.array(" + child + ")" + range(s, "minItems", "maxItems")
				: "Array<" + child + ">";
		}
		if (type === "string") {
			let result = "z.string()";
			for (const [key, op] of [
				["minLength", ">="],
				["maxLength", "<="],
			])
				if (s[key] !== undefined)
					result +=
						".refine(v => Array.from(v).length " + op + " " + s[key] + ")";
			return z ? result : "string";
		}
		if (type === "integer" || type === "number")
			return z
				? "z.number()" +
						(type === "integer" ? ".refine(Number.isInteger)" : "") +
						range(s, "minimum", "maximum")
				: "number";
		if (type === "boolean" || type === "null")
			return z ? "z." + type + "()" : type;
		if (Object.keys(s).some((k) => !["description", "title"].includes(k)))
			throw Error("Generation incomplete for constraints without a type");
		// A required property using z.unknown() may accept absence. Refuse this schema for generation.
		if (z) throw Error("Generation incomplete for unconstrained values");
		return "unknown";
	});
	return parts.length === 1
		? parts[0]
		: z
			? "z.union([" + parts.join(", ") + "])"
			: parts.join(" | ");
}
function range(s: Schema, lo: string, hi: string) {
	return (
		(s[lo] === undefined ? "" : ".min(" + s[lo] + ")") +
		(s[hi] === undefined ? "" : ".max(" + s[hi] + ")")
	);
}
export function generateTypeScript(schema: Schema, name = "Payload") {
	prepare(schema, name);
	const expr = render(schema, false);
	return (
		"// Structural type. Validate value constraints at runtime.\n" +
		(schema.type === "object" && !schema.enum
			? "export interface " + name + " " + expr
			: "export type " + name + " = " + expr + ";")
	);
}
export function generateZod(schema: Schema, name = "Payload") {
	prepare(schema, name);
	return (
		'import { z } from "zod";\nexport const ' +
		name +
		"Schema = " +
		render(schema, true) +
		";\nexport type " +
		name +
		" = z.infer<typeof " +
		name +
		"Schema>;"
	);
}
