import { expect, test } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
test("deadline terminates a busy worker and permits recovery", async ({
	page,
}) => {
	await page.addInitScript(() => {
		const Native = window.Worker;
		let delayFirst = true;
		window.Worker = class extends Native {
			constructor(url: string | URL, options?: WorkerOptions) {
				super(
					delayFirst
						? URL.createObjectURL(
								new Blob(
									[
										'self.onmessage=()=>{const end=Date.now()+6000;while(Date.now()<end){};postMessage("late")}',
									],
									{ type: "application/javascript" },
								),
							)
						: url,
					options,
				);
				delayFirst = false;
			}
			override terminate() {
				super.terminate();
				document.documentElement.setAttribute("data-worker-terminated", "true");
			}
		};
	});
	await page.goto("/workspace/");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByRole("alert")).toContainText("time limit", {
		timeout: 8000,
	});
	await expect(page.locator("html")).toHaveAttribute(
		"data-worker-terminated",
		"true",
	);
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByText("FAIL", { exact: true })).toBeVisible();
});
for (const [width, height] of [
	[1920, 1080],
	[1440, 900],
	[1280, 800],
	[1024, 768],
	[768, 1024],
	[390, 844],
	[320, 740],
]) {
	test("Workspace at " + width, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await page.goto("/workspace/");
		await page.getByRole("button", { name: "Analyze contracts" }).click();
		await expect(
			page.getByText("BREAKING", { exact: true }).first(),
		).toBeVisible();
		await page.getByRole("button", { name: /BREAKING.*\/status/ }).click();
		await expect(page.locator(".proof pre").first()).toContainText("refunded");
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
		).toBeLessThanOrEqual(width);
		if (test.info().project.name === "chromium")
			await page.screenshot({
				path:
					"codex-evidence/screenshots/v02/" +
					(process.env.PAYLOADPROOF_PUBLIC_ORIGIN
						? "production-"
						: "workspace-") +
					width +
					".png",
				fullPage: true,
			});
	});
}
test("Offline validation, artifacts and comparison match local CLI", async ({
	page,
	context,
	baseURL,
}) => {
	const external: string[] = [];
	context.on("request", (r) => {
		if (new URL(r.url()).origin !== new URL(baseURL!).origin)
			external.push(r.url());
	});
	await page.goto("/workspace/");
	await page.evaluate(() => navigator.serviceWorker.ready);
	await context.setOffline(true);
	await page.reload();
	const baseline = readFileSync("fixtures/baseline.json", "utf8");
	await page.getByLabel("Trusted baseline", { exact: true }).fill(baseline);
	await page
		.getByLabel("Upload Candidate contract")
		.setInputFiles("fixtures/compatible.json");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await page.getByText("report.json", { exact: true }).click();
	const report = JSON.parse(
		await page.locator("details[open] pre").innerText(),
	);
	expect(report).toEqual(
		JSON.parse(
			execFileSync(
				process.execPath,
				[
					"packages/cli/dist/index.js",
					"compare",
					"fixtures/baseline.json",
					"fixtures/compatible.json",
					"--json",
				],
				{ encoding: "utf8" },
			),
		),
	);
	await page.getByLabel("Input mode").selectOption("validate");
	await page.getByLabel("Payload", { exact: true }).fill('"paid"');
	await page.getByRole("button", { name: "Validate payload" }).click();
	await expect(page.getByText("PASS", { exact: true })).toBeVisible();
	await page.getByText("validator.ts", { exact: true }).click();
	const download = page.waitForEvent("download");
	await page.getByRole("button", { name: "Download validator.ts" }).click();
	expect((await download).suggestedFilename()).toBe("validator.ts");
	await page.getByRole("button", { name: "Dark theme" }).click();
	await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
	expect(external).toEqual([]);
	expect(
		await page.evaluate(() => localStorage.length + sessionStorage.length),
	).toBe(0);
});
