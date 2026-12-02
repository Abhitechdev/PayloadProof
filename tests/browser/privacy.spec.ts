import { test, expect } from "@playwright/test";
test("online analysis, keyboard navigation and clipboard export keep user strings local", async ({
	page,
	context,
	baseURL,
}) => {
	const origin = new URL(baseURL!).origin;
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
	await page.goto("/");
	await page.keyboard.press("Tab");
	await expect(page.getByRole("button", { name: "Dark theme" })).toBeFocused();
	const literal = "<payloadproof-example>local-only</payloadproof-example>";
	await page
		.getByLabel("Trusted baseline", { exact: true })
		.fill(JSON.stringify({ type: "string", enum: ["paid"] }));
	await page
		.getByLabel("Candidate contract", { exact: true })
		.fill(JSON.stringify({ type: "string", enum: ["paid", literal] }));
	await page.getByRole("button", { name: "Analyze contracts" }).press("Enter");
	await expect(page.getByText("BREAKING", { exact: true })).toBeVisible();
	await expect(page.locator("li pre")).toContainText(literal);
	expect(await page.locator("payloadproof-example").count()).toBe(0);
	await page.getByText("report.json", { exact: true }).click();
	await page.getByRole("button", { name: "Copy report.json" }).click();
	expect(
		JSON.parse(await page.evaluate(() => navigator.clipboard.readText()))
			.findings[0].proof,
	).toBe(literal);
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
