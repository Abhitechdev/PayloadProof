import { test, expect } from "@playwright/test";

test("only the isolated analysis worker can compile validators", async ({ page }) => {
	for (const route of ["/", "/guide/", "/workspace/"]) {
		const response = await page.goto(route);
		const headers = response!.headers();
		expect(headers["x-content-type-options"]).toBe("nosniff");
		expect(headers["x-frame-options"]).toBe("DENY");
		expect(headers["referrer-policy"]).toBe("no-referrer");
		expect(headers["permissions-policy"]).toContain("camera=()");
		const policy = headers["content-security-policy"];
		expect(policy).toContain("frame-ancestors 'none'");
		expect(policy).toContain("script-src 'self'");
		expect(policy).not.toContain("unsafe-");
	}
	const started = page.waitForEvent("worker");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	const worker = await started;
	const response = await page.request.get(worker.url());
	expect(response.ok()).toBe(true);
	const policy = response.headers()["content-security-policy"];
	expect(policy).toContain("script-src 'unsafe-eval'");
	expect(policy).toContain("connect-src 'none'");
	await expect(page.locator(".proof")).toBeVisible();
});

test("online analysis, keyboard navigation and clipboard export keep user strings local", async ({
	page,
	context,
	baseURL,
	browserName,
}) => {
	const origin = new URL(baseURL!).origin;
	if (browserName === "chromium")
		await context.grantPermissions(["clipboard-read", "clipboard-write"], {
			origin,
		});
	const requests: string[] = [];
	const errors: string[] = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("console", (msg) => {
		if (msg.type() === "error") errors.push(msg.text());
	});
	context.on("request", (r) => requests.push(r.method() + " " + r.url()));
	await page.goto("/workspace/");
	const theme = page.getByRole("button", { name: "Dark theme" });
	await expect(theme).toBeVisible();
	await page.keyboard.press("Tab");
	if (browserName === "webkit") {
		// Native WebKit traversal may prefer form fields over links.
		await expect(
			page.locator(
				"a:focus, button:focus, input:focus, select:focus, textarea:focus, summary:focus",
			),
		).toHaveCount(1);
	} else {
		await expect(
			page.getByRole("link", { name: "PayloadProof home" }),
		).toBeFocused();
	}
	await theme.focus();
	await expect(theme).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(theme).toHaveAttribute("aria-pressed", "true");
	const literal = "<payloadproof-example>local-only</payloadproof-example>";
	await page
		.getByLabel("Trusted baseline", { exact: true })
		.fill(JSON.stringify({ type: "string", enum: ["paid"] }));
	await page
		.getByLabel("Candidate contract", { exact: true })
		.fill(JSON.stringify({ type: "string", enum: ["paid", literal] }));
	await page.getByRole("button", { name: "Analyze contracts" }).press("Enter");
	await expect(page.getByText("BREAKING", { exact: true })).toBeVisible();
	await expect(page.locator(".proof pre").first()).toContainText(literal);
	expect(await page.locator("payloadproof-example").count()).toBe(0);
	await page.getByText("report.json", { exact: true }).click();
	await page.getByRole("button", { name: "Copy report.json" }).click();
	await expect(page.getByRole("status")).toHaveText("Copied report.json");
	if (browserName === "chromium") {
		expect(
			await page.evaluate(async (marker) => {
				const expected =
					document.querySelector("details[open] pre")?.textContent;
				return (
					!!expected?.includes(marker) &&
					(await navigator.clipboard.readText()).replaceAll("\r\n", "\n") ===
						expected
				);
			}, literal),
		).toBe(true);
	}
	expect(
		requests.every(
			(r) => r.startsWith("GET " + origin + "/") && !r.includes("local-only"),
		),
	).toBe(true);
	await page.reload();
	await expect(
		page.getByLabel("Candidate contract", { exact: true }),
	).not.toHaveValue(new RegExp("local-only"));
	expect(errors).toEqual([]);
});
