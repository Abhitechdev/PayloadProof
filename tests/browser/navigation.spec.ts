import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("all same-origin links, fragments and shared navigation resolve on every route", async ({
	page,
	request,
	baseURL,
}) => {
	const checked = new Set<string>();
	for (const path of ["/", "/guide/", "/workspace/"]) {
		await page.goto(path);
		const links = await page
			.locator("a[href]")
			.evaluateAll((nodes) =>
				nodes.map((node) => (node as HTMLAnchorElement).href),
			);
		for (const url of new Set(links)) {
			const target = new URL(url);
			expect(url.endsWith("#"), url).toBe(false);
			if (target.origin !== new URL(baseURL!).origin) {
				expect(target.protocol).toBe("https:");
				continue;
			}
			if (checked.has(url)) continue;
			checked.add(url);
			const response = await request.get(target.pathname + target.search);
			expect(response.status(), url).toBe(200);
			if (target.hash) {
				const html = await response.text();
				expect(
					await page.evaluate(
						([source, id]) =>
							!!new DOMParser()
								.parseFromString(source, "text/html")
								.getElementById(id),
						[html, target.hash.slice(1)],
					),
					url,
				).toBe(true);
			}
		}
		await page.setViewportSize({ width: 390, height: 844 });
		const menu = page.getByRole("button", { name: "Menu" });
		await menu.click();
		await expect(page.locator("#site-nav a").first()).toBeFocused();
		const developer = page.locator(".developer-menu summary");
		await developer.press("Enter");
		await developer.press("Escape");
		await expect(developer).toBeFocused();
		await developer.press("Escape");
		await expect(menu).toBeFocused();
		await menu.click();
		await page
			.locator("#site-nav")
			.getByRole("link", { name: "Features", exact: true })
			.click();
		await expect(page).toHaveURL(/\/#features$/);
		await expect(menu).toHaveAttribute("aria-expanded", "false");
		await expect(
			page.locator("#site-nav a[href='/#features']"),
		).toHaveAttribute("aria-current", "location");
		expect(
			(await page.locator("#features").boundingBox())!.y,
		).toBeGreaterThanOrEqual(
			(await page.locator("header").boundingBox())!.height - 1,
		);
	}
});

test("keyboard tabs, FAQ disclosures, copied snippets and guide navigation", async ({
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
	await page.locator("#lab-response").press("ArrowRight");
	await expect(page.locator("#lab-result")).toContainText("Compatible request");
	await expect(page.locator(".direction-lab a")).toHaveAttribute(
		"href",
		/direction=request/,
	);
	await page.locator("#lab-request").press("Home");
	await expect(page.locator("#lab-result")).toContainText("refunded");
	for (const disclosure of await page.locator("#faq details").all()) {
		const summary = disclosure.locator("summary");
		await summary.press("Enter");
		await expect(disclosure).toHaveAttribute("open", "");
		await summary.press("Space");
		await expect(disclosure).not.toHaveAttribute("open", "");
	}
	for (const path of ["/", "/guide/"]) {
		await page.goto(path);
		for (const button of await page.locator("[data-copy]").all()) {
			const id = (await button.getAttribute("data-copy"))!;
			if (id === "workflow") await page.locator("#cli-tab").press("ArrowRight");
			await button.click();
			await expect(button.locator("..").locator("span")).toContainText(
				/copied/i,
			);
			if (browserName === "chromium")
				expect(
					(
						await page.evaluate(() => navigator.clipboard.readText())
					).replaceAll("\r\n", "\n"),
				).toBe(await page.locator("#" + id).textContent());
		}
	}
	await page.setViewportSize({ width: 320, height: 800 });
	const contents = page.getByRole("button", { name: "On this page" });
	await contents.click();
	await page.locator("#contents a[href='#cli']").click();
	await expect(page).toHaveURL(/#cli$/);
	await expect(contents).toHaveAttribute("aria-expanded", "false");
});

test("workspace artifact controls export and copy the displayed content", async ({
	page,
	context,
	browserName,
	baseURL,
}) => {
	if (browserName === "chromium")
		await context.grantPermissions(["clipboard-read", "clipboard-write"], {
			origin: new URL(baseURL!).origin,
		});
	await page.goto("/workspace/?demo=payment");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await page.getByRole("button", { name: "Copy witness" }).click();
	await expect(page.getByRole("status")).toContainText("Copied witness");
	const constraints = page.locator(".constraints");
	await constraints.locator("summary").click();
	await expect(constraints.locator("pre")).toHaveCount(2);
	await constraints.locator("summary").click();
	for (const details of await page
		.locator(".panel details:not(.constraints)")
		.all()) {
		const name = (await details.locator("summary").innerText()).trim();
		await details.locator("summary").click();
		const text = await details.locator("pre").textContent();
		await details
			.getByRole("button", { name: "Copy " + name, exact: true })
			.click();
		await expect(page.getByRole("status")).toHaveText("Copied " + name);
		if (browserName === "chromium")
			expect(
				(await page.evaluate(() => navigator.clipboard.readText())).replaceAll(
					"\r\n",
					"\n",
				),
			).toBe(text);
		const saving = page.waitForEvent("download");
		await details
			.getByRole("button", { name: "Download " + name, exact: true })
			.click();
		const file = await saving;
		expect(file.suggestedFilename()).toBe(name);
		expect(await readFile((await file.path())!, "utf8")).toBe(text);
	}
});
