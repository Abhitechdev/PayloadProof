import { Ajv } from "ajv";
import type { Direction, Report, Schema } from "./index.js";

const keywords = new Set(
	"type properties required additionalProperties items enum minimum maximum minLength maxLength minItems maxItems title description".split(
		" ",
	),
);
const kinds = [
	"null",
	"boolean",
	"integer",
	"number",
	"string",
	"array",
	"object",
];
const values = (s: Schema): string[] =>
	Array.isArray(s.type)
		? s.type
		: typeof s.type === "string"
			? [s.type]
			: kinds;
const fields = (s: Schema) => (s.properties ?? {}) as Record<string, Schema>;
const required = (s: Schema) => (s.required ?? []) as string[];
const item = (s: Schema) => (s.items ?? {}) as Schema;
const lo = (s: Schema, k: string) =>
	Number(s[k] ?? (k === "minimum" ? -Infinity : 0));
const hi = (s: Schema, k: string) => Number(s[k] ?? Infinity);
const limits = [
	["minimum", "maximum"],
	["minItems", "maxItems"],
	["minLength", "maxLength"],
];
const validator = () =>
	new Ajv({
		strict: false,
		ownProperties: true,
		addUsedSchema: false,
		allErrors: true,
	});

export function validatePayload(schema: Schema, value: unknown): Report {
	const report = compare(schema, schema, "request");
	if (report.status === "incomplete") return report;
	const check = validator().compile(schema);
	return check(value)
		? report
		: {
				direction: "request",
				status: "fail",
				findings: [
					{
						id: "PP-INVALID-PAYLOAD",
						severity: "BREAKING",
						path: "$",
						message:
							"Payload violates the supplied contract. " +
							check.errors?.[0]?.message,
					},
				],
			};
}

export function checkSubset(s: Schema, depth = 0, budget = { nodes: 0 }): void {
	if (++budget.nodes > 256 || depth > 20) throw Error("Schema analysis limit");
	if (!s || typeof s !== "object" || Array.isArray(s))
		throw Error("Expected a schema object");
	for (const [k, v] of Object.entries(s)) {
		if (!keywords.has(k)) throw Error("Unsupported keyword " + k);
		if (k === "additionalProperties" && typeof v !== "boolean")
			throw Error("Unsupported additionalProperties policy");
		if (
			k === "enum" &&
			(!Array.isArray(v) ||
				v.length > 32 ||
				v.some((x) => x !== null && typeof x === "object"))
		)
			throw Error("Expected bounded primitive enum");
		if (k === "items") checkSubset(v as Schema, depth + 1, budget);
		if (k === "properties")
			for (const [key, child] of Object.entries(fields(s))) {
				if (["__proto__", "prototype", "constructor"].includes(key))
					throw Error("Unsupported field name");
				checkSubset(child, depth + 1, budget);
			}
	}
}
// Sufficient inclusion rules. A failed rule leaves the relation undecided until a
// complete instance distinguishes the two contracts.
function subset(a: Schema, b: Schema, ajv: Ajv): boolean {
	if (Array.isArray(a.enum))
		return a.enum.every((x) => !ajv.validate(a, x) || ajv.validate(b, x));
	if (Array.isArray(b.enum)) return false;
	for (const t of values(a)) {
		const group =
			t === "integer" || t === "number"
				? 0
				: t === "array"
					? 1
					: t === "string"
						? 2
						: -1;
		if (group >= 0) {
			const [lower, upper] = limits[group];
			const min = lo(a, lower),
				max = hi(a, upper);
			if (min > max || (t === "integer" && Math.ceil(min) > Math.floor(max)))
				continue;
			if (min < lo(b, lower) || max > hi(b, upper)) return false;
		}
		if (
			!values(b).includes(t) &&
			!(t === "integer" && values(b).includes("number"))
		)
			return false;
		if (
			t === "array" &&
			b.items &&
			hi(a, "maxItems") > 0 &&
			!subset(item(a), item(b), ajv)
		)
			return false;
		if (t === "object") {
			if (required(b).some((k) => !required(a).includes(k))) return false;
			if (b.additionalProperties === false && a.additionalProperties !== false)
				return false;
			const src = fields(a),
				dst = fields(b);
			for (const k of new Set([...Object.keys(src), ...Object.keys(dst)])) {
				if (!Object.hasOwn(src, k) && a.additionalProperties === false)
					continue;
				if (!Object.hasOwn(dst, k) && b.additionalProperties === false)
					return false;
				if (
					Object.hasOwn(dst, k) &&
					!subset(Object.hasOwn(src, k) ? src[k] : {}, dst[k], ajv)
				)
					return false;
			}
		}
	}
	return true;
}
interface Trial {
	value: unknown;
	path: string;
	id: string;
}
function trials(
	a: Schema,
	b: Schema,
	path: string,
	budget: { steps: number },
): Trial[] {
	if (++budget.steps > 500) throw Error("Witness search limit");
	const output: Trial[] = [];
	function put(value: unknown, id: string, p = path) {
		if (++budget.steps > 12000) throw Error("Witness search limit");
		output.push({ value, path: p, id });
	}
	if (Array.isArray(a.enum)) {
		for (const x of [...a.enum].sort((l, r) =>
			JSON.stringify(l) < JSON.stringify(r)
				? -1
				: JSON.stringify(l) > JSON.stringify(r)
					? 1
					: 0,
		))
			put(x, "PP-ENUM");
		return output;
	}
	for (const t of [...values(a)].sort()) {
		if (t === "null") put(null, "PP-TYPE");
		if (t === "boolean") {
			put(true, "PP-TYPE");
			put(false, "PP-TYPE");
		}
		if (t === "integer" || t === "number") {
			const candidates = new Set([1, 0, -1, 1.5]);
			for (const s of [a, b])
				for (const k of ["minimum", "maximum"])
					if (typeof s[k] === "number")
						for (const n of [s[k], Math.ceil(s[k]) + 1, Math.floor(s[k]) - 1])
							candidates.add(n);
			for (const n of candidates)
				if (
					(t !== "integer" || Number.isInteger(n)) &&
					n >= lo(a, "minimum") &&
					n <= hi(a, "maximum")
				)
					put(n, "PP-NUMBER");
		}
		if (t === "string" || t === "array") {
			const [min, max] = limits[t === "string" ? 2 : 1];
			const lengths = new Set([
				1,
				0,
				2,
				lo(a, min),
				hi(a, max),
				lo(b, min) - 1,
				hi(b, max) + 1,
			]);
			let children: Trial[] | undefined;
			for (const n of lengths) {
				if (!Number.isInteger(n) || n < lo(a, min) || n > hi(a, max) || n > 64)
					continue;
				if (t === "string") {
					put("x".repeat(n), "PP-STRING");
					continue;
				}
				if (!n) {
					put([], "PP-ARRAY");
					continue;
				}
				// Unconstrained items need only primitive representatives unless the peer constrains them.
				children ??=
					Object.keys(item(a)).length || Object.keys(item(b)).length
						? trials(item(a), item(b), path + "[]", budget)
						: [{ value: null, id: "PP-ARRAY", path }];
				for (const child of children.slice(0, 64))
					put(Array(n).fill(child.value), child.id, child.path);
			}
		}
		if (t === "object") {
			const src = fields(a),
				dst = fields(b);
			const base: Record<string, unknown> = Object.create(null);
			const variants = new Map<string, Trial[]>();
			const keys = new Set([
				...required(a),
				...Object.keys(src),
				...Object.keys(dst),
			]);
			for (const k of [...keys].sort()) {
				if (!Object.hasOwn(src, k) && a.additionalProperties === false)
					continue;
				const child = Object.hasOwn(src, k) ? src[k] : {};
				const peer = Object.hasOwn(dst, k) ? dst[k] : {};
				const p = path + "[" + JSON.stringify(k) + "]";
				const options =
					Object.keys(child).length || Object.keys(peer).length
						? trials(child, peer, p, budget)
						: [{ value: null, path: p, id: "PP-PROPERTY" }];
				variants.set(k, options);
				if (required(a).includes(k) && options.length)
					base[k] = options[0].value;
			}
			put(base, "PP-REQUIRED");
			for (const [k, options] of variants)
				for (const x of options.slice(0, 96))
					put({ ...base, [k]: x.value }, x.id, x.path);
			if (a.additionalProperties !== false) {
				let key = "extra";
				while (keys.has(key)) key += "_";
				put({ ...base, [key]: true }, "PP-ADDITIONAL-PROPERTIES");
			}
		}
	}
	return output;
}
export function compare(
	a: Schema,
	b: Schema,
	direction: Direction = "response",
): Report {
	if (direction !== "request" && direction !== "response")
		throw Error("Expected request or response");
	try {
		checkSubset(a);
		checkSubset(b);
		const ajv = validator(),
			old = ajv.compile(a),
			next = ajv.compile(b);
		const [src, dst] = direction === "request" ? [a, b] : [b, a];
		if (subset(src, dst, ajv)) {
			const equal = subset(dst, src, ajv);
			return {
				direction,
				status: "pass",
				findings: equal
					? []
					: [
							{
								id: "PP-COMPATIBLE",
								severity: "WARNING",
								path: "$",
								message:
									"Directional inclusion established. Review the contract change.",
							},
						],
			};
		}
		const findings: Report["findings"] = [];
		for (const x of trials(src, dst, "$", { steps: 0 })) {
			let remaining = 4096;
			function count(value: unknown) {
				if (--remaining < 0) throw Error("Expanded proof size limit exceeded");
				if (value && typeof value === "object")
					for (const child of Object.values(value)) count(child);
			}
			count(x.value);
			const before = old(x.value),
				after = next(x.value);
			if (!(direction === "request" ? before && !after : after && !before))
				continue;
			const reject = before ? next : old;
			for (const error of reject.errors ?? []) {
				const id = "PP-" + error.keyword.toUpperCase();
				const path = error.instancePath || "$";
				if (findings.some((f) => f.path === path && f.id === id)) continue;
				findings.push({
					id,
					path,
					severity: "BREAKING",
					proof: x.value,
					message:
						"Verified against both root contracts. " + ajv.errorsText([error]),
				});
			}
		}
		if (findings.length) return { direction, status: "fail", findings };
		throw Error("Directional inclusion is unresolved within the search limits");
	} catch (error) {
		return {
			direction,
			status: "incomplete",
			findings: [
				{
					id: "PP-INCOMPLETE",
					severity: "INCOMPLETE",
					path: "$",
					message:
						error instanceof Error ? error.message : "Incomplete analysis",
				},
			],
		};
	}
}
