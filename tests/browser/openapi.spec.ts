import { test, expect } from "@playwright/test";

test("the usage guide and license notices are reachable after an offline reload", async ({
	page,
	context,
}) => {
	await page.goto("/workspace/");
	await page.evaluate(() => navigator.serviceWorker.ready);
	await context.setOffline(true);
	await page.reload();
	await page
		.getByRole("link", { name: "Documentation", exact: true })
		.first()
		.click();
	await expect(
		page.getByRole("heading", { name: "Usage guide" }),
	).toBeVisible();
	for (const label of ["Application licenses", "Analysis worker licenses"]) {
		const response = page.waitForResponse((r) =>
			r.url().endsWith("-notices.txt"),
		);
		await page.getByRole("link", { name: label }).click();
		expect((await response).status()).toBe(200);
		await page.goBack();
	}
	await page.getByRole("link", { name: "Contract workspace" }).click();
	await expect(
		page.getByRole("heading", { name: "Contract workspace" }),
	).toBeVisible();
});

test("uploads YAML and JSON, switches OpenAPI direction and restores the webhook demo", async ({
	page,
}) => {
	const errors: string[] = [];
	page.on("pageerror", (err) => errors.push(err.message));
	await page.goto("/workspace/");
	await page.getByLabel("Input mode").selectOption("openapi");
	const body = (type: string) => ({
		content: { "application/json": { schema: { type } } },
	});
	const operation = (type: string) => ({
		post: { requestBody: body(type), responses: { "200": body(type) } },
	});
	const yaml =
		"openapi: 3.1.0\npaths:\n  /payments:\n    post:\n      requestBody:\n" +
		"        content: {application/json: {schema: {type: integer}}}\n      responses:\n        '200':\n          content: {application/json: {schema: {type: integer}}}\n";
	await page.getByLabel("Upload Trusted baseline").setInputFiles({
		name: "before.yaml",
		mimeType: "text/yaml",
		buffer: Buffer.from(yaml),
	});
	await page.getByLabel("Upload Candidate contract").setInputFiles({
		name: "after.json",
		mimeType: "application/json",
		buffer: Buffer.from(
			JSON.stringify({
				openapi: "3.1.0",
				paths: { "/payments": operation("number") },
			}),
		),
	});
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByText("BREAKING", { exact: true })).toBeVisible();
	await expect(
		page.getByText("regression.json", { exact: true }),
	).toBeVisible();
	await page.getByLabel("Body to compare").selectOption("request");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByText("PASS", { exact: true })).toBeVisible();
	await page.getByLabel("Operation path").fill("/missing");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await expect(page.getByRole("alert")).toContainText("not found");
	await page.getByRole("button", { name: "Load webhook demo" }).click();
	await expect(page.getByLabel("Input mode")).toHaveValue("compare");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	await page.getByRole("button", { name: /BREAKING.*\/status/ }).click();
	await expect(page.locator(".proof pre").first()).toContainText("refunded");
	expect(errors).toEqual([]);
});
