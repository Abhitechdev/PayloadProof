import { test, expect } from "@playwright/test";
import { validatePayload } from "../../packages/core/dist/index.js";

test("migration files replay both contracts and samples only report observations", async ({
	page,
}) => {
	await page.goto("/");
	await page.getByRole("button", { name: "Analyze contracts" }).click();
	const regression = page
		.locator("details")
		.filter({ has: page.getByText("regression.json", { exact: true }) });
	await regression.locator("summary").click();
	const fixture = JSON.parse(await regression.locator("pre").innerText());
	expect(fixture.cases.length).toBeGreaterThan(0);
	for (const row of fixture.cases) {
		expect(
			validatePayload(fixture.baseline, row.payload).status === "pass",
		).toBe(row.expected.baseline);
		expect(
			validatePayload(fixture.candidate, row.payload).status === "pass",
		).toBe(row.expected.candidate);
	}
	const migration = page
		.locator("details")
		.filter({ has: page.getByText("migration.txt", { exact: true }) });
	await migration.locator("summary").click();
	await expect(migration.locator("pre")).toContainText(fixture.cases[0].rule);
	await page.getByLabel("Input mode").selectOption("samples");
	await page.getByLabel("Baseline sample", { exact: true }).fill("[1]");
	await page.getByLabel("Candidate sample", { exact: true }).fill("[1,null]");
	await page.getByRole("button", { name: "Compare samples" }).click();
	await expect(page.getByText("INCOMPLETE", { exact: true })).toBeVisible();
	await expect(
		page.getByRole("listitem").getByText(/Observed shapes differ/),
	).toBeVisible();
	await expect(page.getByText("regression.json", { exact: true })).toHaveCount(
		0,
	);
});
