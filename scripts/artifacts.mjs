import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import {
	generateZod,
	generateTypeScript,
} from "../packages/core/dist/index.js";
const require = createRequire(
	new URL("../packages/core/package.json", import.meta.url),
);
const Ajv = require("ajv");
const field = 'a."鍵';
const obj = {
	type: "object",
	properties: {
		[field]: { type: ["integer", "null"], minimum: 1 },
		default: { type: "string", maxLength: 1 },
	},
	required: [field],
	additionalProperties: false,
};
const schemas = [
	obj,
	{ ...obj, additionalProperties: true },
	{ type: "array", items: obj, minItems: 1, maxItems: 2 },
	{ type: ["integer", "null"], maximum: 3 },
	{ type: "string", minLength: 1, maxLength: 1 },
	{ type: "number", enum: [2, 3], minimum: 3 },
	{ type: "boolean" },
	{ type: ["string", "null"], enum: ["paid", null] },
];
const samples = [
	{},
	null,
	true,
	false,
	0,
	1,
	2,
	3,
	4,
	1.5,
	"",
	"paid",
	"🧭",
	"ab",
	[],
	[{}],
	...[
		{ [field]: 1 },
		{ [field]: null },
		{ [field]: 0 },
		{ [field]: 1, default: "🧭" },
		{ [field]: 1, extra: 0 },
	].flatMap((x) => [x, [x], [x, x], [x, x, x]]),
];
const dir = mkdtempSync(resolve("packages/core/.artifact-"));
const paths = ["types.ts", "validators.ts", "types.js", "validators.js"].map(
	(n) => join(dir, n),
);
try {
	writeFileSync(
		paths[0],
		schemas.map((s, i) => generateTypeScript(s, "Model" + i)).join("\n"),
	);
	writeFileSync(
		paths[1],
		schemas
			.map((s, i) => generateZod(s, "Model" + i))
			.join("\n")
			.replaceAll(/import \{ z \} from "zod";/g, "")
			.replace(/^/, 'import {z} from "zod";\n'),
	);
	execFileSync(
		process.execPath,
		[
			require.resolve("typescript/bin/tsc"),
			"--strict",
			"--skipLibCheck",
			"--module",
			"NodeNext",
			"--target",
			"ES2022",
			...paths.slice(0, 2),
		],
		{ stdio: "inherit" },
	);
	const compiled = await import(pathToFileURL(paths[3]));
	const ajv = new Ajv({ strict: false, ownProperties: true });
	for (const [i, s] of schemas.entries())
		for (const value of samples)
			assert.equal(
				compiled["Model" + i + "Schema"].safeParse(value).success,
				ajv.validate(s, value),
			);
	console.log(
		schemas.length +
			" TS/Zod module pairs compiled, " +
			schemas.length * samples.length +
			" parity comparisons passed",
	);
} finally {
	for (const file of paths) {
		try {
			unlinkSync(file);
		} catch (e) {
			if (e.code !== "ENOENT") throw e;
		}
	}
	rmdirSync(dir);
}
