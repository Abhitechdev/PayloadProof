import { test, expect } from "@playwright/test";
import axe from "axe-core";
import { readFile } from "node:fs/promises";

test("demo direction, CLI copy, mobile navigation and offline routes", async ({
	page,
	context,
	browserName,
	baseURL,
}) => {
	if (browserName === "chromium")
		await context.grantPermissions(["clipboard-read", "clipboard-write"], {
			origin: new URL(baseURL!).origin,
		});
	await page.goto("/");
	await expect(page.locator(".witness")).toContainText("refunded");
	await page.getByRole("button", { name: "Request", exact: true }).click();
	await expect(page.locator("#demo-result")).toContainText(
		"Compatible request",
	);
	await page.getByRole("link", { name: "Inspect in workspace" }).click();
	await expect(page.getByLabel("Compatibility direction")).toHaveValue(
		"request",
	);
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.locator(".verdict")).toHaveText("PASS");
	await page.getByRole("link", { name: "PayloadProof home" }).click();
	await page.getByRole("button", { name: "Copy command" }).click();
	await expect(page.locator("#copy-state")).toHaveText("Command copied");
	await page.setViewportSize({ width: 390, height: 844 });
	const menu = page.getByRole("button", { name: "Menu" });
	await menu.click();
	await expect(menu).toHaveAttribute("aria-expanded", "true");
	await page.keyboard.press("Escape");
	await expect(menu).toBeFocused();
	await menu.click();
	await page
		.locator("nav")
		.getByRole("link", { name: "Documentation" })
		.click();
	await expect(page.getByRole("heading", { level: 1 })).toHaveText(
		"Usage guide",
	);
	await page.evaluate(() => navigator.serviceWorker.ready);
	await context.setOffline(true);
	for (const path of ["/", "/workspace/", "/guide/"]) {
		await page.goto(path);
		await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
	}
	await page.goto("/");
	await expect(page.locator(".witness")).toContainText("refunded");
});

test("drop, format, clear, inspect proofs and export a fixture", async ({
	page,
}) => {
	await page.goto("/workspace/?demo=payment");
	const left = page.getByLabel("Trusted baseline", { exact: true });
	await page.getByRole("button", { name: "Clear Trusted baseline" }).click();
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByRole("alert")).toContainText("Both editors");
	await left.fill("{");
	await page
		.getByRole("button", { name: "Format JSON in Trusted baseline" })
		.click();
	await expect(page.getByRole("alert")).toContainText("Format JSON");
	await page
		.getByLabel("Trusted baseline editor", { exact: true })
		.evaluate((el) => {
			const transfer = new DataTransfer();
			transfer.items.add(
				new File(['{"type":"integer"}'], "units.json", {
					type: "application/json",
				}),
			);
			el.dispatchEvent(
				new DragEvent("drop", { bubbles: true, dataTransfer: transfer }),
			);
		});
	await expect(page.getByText("units.json", { exact: true })).toBeVisible();
	await page
		.getByRole("button", { name: "Format JSON in Trusted baseline" })
		.click();
	await expect(left).toHaveValue('{\n  "type": "integer"\n}');
	await page.getByRole("button", { name: "Copy Trusted baseline" }).click();
	await expect(page.getByRole("status")).toHaveText("Copied Trusted baseline");
	await page.getByLabel("Upload Candidate contract").setInputFiles({
		name: "large.json",
		mimeType: "application/json",
		buffer: Buffer.alloc(1000001, 32),
	});
	await expect(page.getByRole("alert")).toContainText("1 MB");
	await page.getByRole("button", { name: "Load webhook demo" }).click();
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await page.getByRole("button", { name: /BREAKING.*\/status/ }).click();
	await expect(page.locator(".decisions")).toContainText("Baseline · Rejected");
	await page.getByText("Inspect baseline and candidate constraints").click();
	await expect(page.locator(".constraints pre").last()).toContainText(
		"refunded",
	);
	await page.getByRole("button", { name: "Copy witness" }).click();
	await expect(page.getByRole("status")).toHaveText("Copied witness");
	const saving = page.waitForEvent("download");
	await page.getByRole("button", { name: "Download fixture" }).click();
	const file = await saving;
	expect(
		JSON.parse(await readFile((await file.path())!, "utf8")).cases.some(
			(c: { path: string }) => c.path === "/status",
		),
	).toBe(true);
});

test("responsive landing and local accessibility audit", async ({
	page,
	browserName,
}) => {
	test.setTimeout(60000);
	await page.goto("/");
	await expect(page.locator(".witness")).toContainText("refunded");
	for (const width of [1920, 1440, 1280, 1024, 768, 390, 320]) {
		await page.setViewportSize({ width, height: 900 });
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
		).toBeLessThanOrEqual(width);
		if (browserName === "chromium")
			await page.screenshot({
				path:
					"test-results/screenshots/" +
					(process.env.PAYLOADPROOF_PUBLIC_ORIGIN ? "live-" : "local-") +
					"landing-" +
					width +
					".png",
				fullPage: true,
			});
	}
	if (browserName === "chromium") {
		for (const path of ["/", "/guide/", "/workspace/"]) {
			await page.goto(path);
			if (path === "/workspace/") {
				await page.getByRole("button", { name: "Analyze contracts" }).click();
				await expect(page.locator(".proof")).toBeVisible();
			}
			await page.addScriptTag({ content: axe.source });
			for (const width of [320, 1440]) {
				await page.setViewportSize({ width, height: 900 });
				for (const dark of [false, true]) {
					const theme = page.getByRole("button", { name: "Dark theme" });
					if ((await theme.getAttribute("aria-pressed")) !== String(dark))
						await theme.click();
					const violations = await page.evaluate(async () => {
						const results = await window.axe.run(document, {
							runOnly: {
								type: "tag",
								values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
							},
						});
						return results.violations.map((v) => ({
							id: v.id,
							nodes: v.nodes.map((n) => n.target),
						}));
					});
					expect(
						violations,
						path + " width " + width + " dark " + dark,
					).toEqual([]);
				}
			}
		}
	}
});

test("analysis waits for a pending upload and then uses its contents", async ({
	page,
}) => {
	await page.addInitScript(() => {
		const read = File.prototype.text;
		File.prototype.text = async function () {
			await new Promise<void>((done) =>
				window.addEventListener("finish-file-read", () => done(), {
					once: true,
				}),
			);
			return read.call(this);
		};
	});
	await page.goto("/workspace/");
	await page
		.getByLabel("Trusted baseline", { exact: true })
		.fill('{"type":"string"}');
	await page.getByLabel("Upload Candidate contract").setInputFiles({
		name: "candidate.json",
		mimeType: "application/json",
		buffer: Buffer.from('{"type":"string"}'),
	});
	await expect(
		page.getByRole("button", { name: "Reading file…" }),
	).toBeDisabled();
	await page.evaluate(() =>
		window.dispatchEvent(new Event("finish-file-read")),
	);
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.locator(".verdict")).toHaveText("PASS");
});
