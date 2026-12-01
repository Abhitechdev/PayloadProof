import { build } from "esbuild";
import {
	mkdirSync,
	copyFileSync,
	writeFileSync,
	readFileSync,
	existsSync,
} from "node:fs";
import { resolve, dirname, join } from "node:path";
const dir = "release/cli";
mkdirSync(dir, { recursive: true });
const result = await build({
	entryPoints: ["packages/cli/src/index.ts"],
	bundle: true,
	platform: "node",
	format: "cjs",
	target: "node22",
	metafile: true,
	outfile: dir + "/command.cjs",
});
const launcher = readFileSync("scripts/launch.cjs", "utf8").replace(
	/\r\n/g,
	"\n",
);
writeFileSync(dir + "/cli.cjs", launcher);
await build({
	entryPoints: ["packages/github-action/src/index.ts"],
	bundle: true,
	platform: "node",
	format: "cjs",
	target: "node22",
	outfile: "packages/github-action/dist/command.cjs",
});
writeFileSync("packages/github-action/dist/launch.cjs", launcher);
copyFileSync("LICENSE", dir + "/LICENSE");
const notices = new Map();
for (const input of Object.keys(result.metafile.inputs).filter((p) =>
	p.includes("node_modules/"),
)) {
	let parent = dirname(resolve(input));
	while (parent !== dirname(parent)) {
		const license = ["LICENSE", "LICENSE.md", "LICENSE.txt", "License"]
			.map((n) => join(parent, n))
			.find(existsSync);
		if (license) {
			notices.set(license, readFileSync(license, "utf8"));
			break;
		}
		parent = dirname(parent);
	}
}
writeFileSync(dir + "/THIRD-PARTY.txt", [...notices.values()].join("\n\n"));
writeFileSync(
	dir + "/package.json",
	JSON.stringify({
		name: "@payloadproof/cli",
		version: "0.1.0-rc.1",
		license: "Apache-2.0",
		bin: { payloadproof: "cli.cjs" },
		engines: { node: ">=22" },
	}),
);
console.log("Standalone npm package prepared under " + dir);
