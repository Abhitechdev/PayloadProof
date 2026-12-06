import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, expect } from "@playwright/test";

// Run before and after a production deployment using the same isolated profile.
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
const expectedHtml = await (await fetch(site)).text();
const workerScript = await (await fetch(new URL("/sw.js", site))).text();
const expectedCache = workerScript.match(
	/const name="(payloadproof-[a-f0-9]+)"/,
)?.[1];
assert.ok(expectedCache, "Identify the actual deployed service worker cache");
const browser = await chromium.launchPersistentContext(profile, {
	headless: true,
});
try {
	const page = await browser.newPage();
	await page.goto(site);
	await page.evaluate(async () => {
		await navigator.serviceWorker.ready;
	});
	let previous;
	if (stage === "after") {
		previous = JSON.parse(readFileSync(record, "utf8"));
		assert.equal(previous.site, site);
		assert.notEqual(expectedCache, previous.cache);
		await page.evaluate(async () => {
			const registration = await navigator.serviceWorker.ready;
			await registration.update();
		});
	}
	// A cache name appears before install finishes. Await its actual homepage bytes.
	const readHome = (client) =>
		client.evaluate(async (cacheName) => {
			const response = await caches.match("/", { cacheName });
			return response ? await response.text() : "";
		}, expectedCache);
	await expect
		.poll(async () => (await readHome(page)) === expectedHtml, {
			timeout: 60000,
		})
		.toBe(true);
	if (previous) {
		await expect
			.poll(
				() =>
					page.evaluate(async (old) => {
						const reg = await navigator.serviceWorker.ready;
						return (
							reg.waiting?.state === "installed" ||
							!(await caches.keys()).includes(old)
						);
					}, previous.cache),
				{ timeout: 30000 },
			)
			.toBe(true);
	}
	for (const client of browser.pages()) await client.close();
	const fresh = await browser.newPage();
	await fresh.goto(site);
	const keys = () =>
		fresh.evaluate(async () =>
			(await caches.keys()).filter((k) => k.startsWith("payloadproof-")),
		);
	await expect.poll(keys, { timeout: 30000 }).toEqual([expectedCache]);
	await expect
		.poll(() => fresh.evaluate(() => !!navigator.serviceWorker.controller))
		.toBe(true);
	await browser.setOffline(true);
	const response = await fresh.reload();
	assert.ok(response?.fromServiceWorker());
	assert.equal(
		await response.text(),
		expectedHtml,
		"offline navigation must serve this deployment's HTML",
	);
	const workspace = fresh.locator(".hero").getByRole("link", { name: "Open workspace" });
	if (await workspace.count()) await workspace.click();
	await fresh.getByRole("button", { name: "Analyze contracts" }).click();
	await fresh.getByText("BREAKING", { exact: true }).first().waitFor();
	assert.deepEqual(await keys(), [expectedCache]);
	if (!previous)
		writeFileSync(record, JSON.stringify({ site, cache: expectedCache }));
	console.log(
		JSON.stringify({
			previous: previous?.cache,
			current: expectedCache,
			offlineHomepage: "byte match",
			offlineComparison: "passed",
		}),
	);
} finally {
	await browser.close();
}
