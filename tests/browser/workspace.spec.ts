import { expect, test } from "@playwright/test";
test("analyzes the bundled webhook regression and renders proof", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Analyze contracts" }).click();
  await expect(page.getByText("BREAKING").first()).toBeVisible();
  await expect(page.getByText(/Verified witness: "refunded"/)).toBeVisible();
  await page.screenshot({ path: "codex-evidence/screenshots/workspace.png", fullPage: true });
});
test("loads cached shell while offline after service-worker activation", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect(page.getByText("PayloadProof").first()).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText("PayloadProof").first()).toBeVisible();
});
