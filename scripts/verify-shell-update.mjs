import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

// Run before and after a production deployment using the same temporary profile.
const [stage, site, profile] = process.argv.slice(2);
if (
	!["before", "after"].includes(stage) ||
	!profile ||
	new URL(site).protocol !== "https:"
) {
	throw Error(
		"Expected before|after, HTTPS site and a temporary Chromium profile directory",
	);
}
const record = join(profile, "verified-shell.json");
const browser = await chromium.launchPersistentContext(profile, {
	headless: true,
});
try {
	const page = await browser.newPage();
	await page.goto(site);
	await page.evaluate(async () => {
		await navigator.serviceWorker.ready;
	});
	if (stage === "after") {
		const previous = JSON.parse(readFileSync(record, "utf8"));
		assert.equal(previous.site, site);
		await page.evaluate(async () => {
			const registration = await navigator.serviceWorker.ready;
			await registration.update();
		});
		await page.waitForFunction(async (old) => {
			const registration = await navigator.serviceWorker.ready;
			return (
				!!registration.waiting ||
				(await caches.keys()).some(
					(k) => k.startsWith("payloadproof-") && k !== old,
				)
			);
		}, previous.cache);
		// Closing every old client allows the waiting worker to activate naturally.
		for (const client of browser.pages()) await client.close();
		const fresh = await browser.newPage();
		await fresh.goto(site);
		await fresh.waitForFunction(async (old) => {
			const keys = await caches.keys();
			return (
				navigator.serviceWorker.controller &&
				!keys.includes(old) &&
				keys.some((k) => k.startsWith("payloadproof-"))
			);
		}, previous.cache);
		await browser.setOffline(true);
		await fresh.reload();
		await fresh.getByRole("button", { name: "Analyze contracts" }).click();
		await fresh.getByText("BREAKING", { exact: true }).first().waitFor();
		console.log(
			JSON.stringify({
				previous: previous.cache,
				current: await fresh.evaluate(() => caches.keys()),
				offlineComparison: "passed",
			}),
		);
	} else {
		await page.reload();
		await page.waitForFunction(() => !!navigator.serviceWorker.controller);
		const keys = await page.evaluate(() => caches.keys());
		const projectKeys = keys.filter((k) => k.startsWith("payloadproof-"));
		assert.equal(projectKeys.length, 1);
		writeFileSync(record, JSON.stringify({ site, cache: projectKeys[0] }));
		console.log("Installed production shell", projectKeys[0]);
	}
} finally {
	await browser.close();
}
