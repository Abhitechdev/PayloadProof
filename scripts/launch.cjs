#!/usr/bin/env node
const { spawnSync } = require("node:child_process");
const { join } = require("node:path");
const result = spawnSync(
	process.execPath,
	[
		"--max-old-space-size=128",
		join(__dirname, "command.cjs"),
		...process.argv.slice(2),
	],
	{
		timeout: 10000,
		killSignal: "SIGKILL",
		stdio: "inherit",
		windowsHide: true,
	},
);
if (result.error || result.signal) {
	console.error("Analysis process exceeded its limit or failed to start.");
	process.exitCode = 3;
} else {
	process.exitCode = result.status ?? 2;
}
