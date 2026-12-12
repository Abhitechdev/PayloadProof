import { test, expect } from "@playwright/test";
import { createServer } from "node:http";
import { globSync, readFileSync } from "node:fs";
import { sep } from "node:path";
import type { AddressInfo } from "node:net";
test("new shell activates after previous tabs close", async ({ context }) => {
	// Snapshot the build before serving requests. Only the map sees request paths.
	const files = new Map<string, Buffer>();
	for (const file of globSync(["*.html", "*/index.html", "*.svg", "*.png", "*.txt", "*.xml", "sw.js", "assets/*.{css,js}"], {
		cwd: "apps/web/dist",
	})) {
		files.set(file.split(sep).join("/"), readFileSync("apps/web/dist/" + file));
	}
	let revision = 1;
	let signalActivation!: () => void;
	const activated = new Promise<void>((resolve) => {
		signalActivation = resolve;
	});
	const server = createServer((req, res) => {
		if (req.url === "/activated-2") {
			res.writeHead(204).end();
			signalActivation();
			return;
		}
		const path =
			req.url === "/"
				? "index.html"
				: req.url === "/workspace/"
					? "workspace/index.html"
					: req.url === "/guide/"
						? "guide/index.html"
						: (req.url ?? "").slice(1);
		const asset = files.get(path);
		if (!asset) {
			res.writeHead(404).end();
			return;
		}
		try {
			if (path === "social-preview.png") {
				res
					.writeHead(200, { "Content-Type": "image/png" })
					.end(asset);
				return;
			}
			let body = asset.toString("utf8");
			if (path === "sw.js") {
				body = body.replace(
					"payloadproof-",
					"payloadproof-test" + revision + "-",
				);
				if (revision === 2)
					body +=
						"\nself.addEventListener('activate', e => e.waitUntil(fetch('/activated-2')));";
			}
			if (path === "index.html")
				body = body.replace(
					"<html ",
					'<html data-revision="' + revision + '" ',
				);
			res
				.writeHead(200, {
					"Cache-Control": "no-store",
					"Content-Type": path.endsWith(".html")
						? "text/html"
						: path.endsWith(".css")
							? "text/css"
							: "application/javascript",
				})
				.end(body);
		} catch {
			res.writeHead(404).end();
		}
	});
	await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
	try {
		const origin = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
		const first = await context.newPage();
		await first.goto(origin);
		await first.evaluate(() => navigator.serviceWorker.ready);
		revision = 2;
		await first.evaluate(async () => {
			const reg = await navigator.serviceWorker.ready;
			await reg.update();
		});
		await first.waitForFunction(
			async () => !!(await navigator.serviceWorker.ready).waiting,
		);
		await first.close();
		await activated;
		const second = await context.newPage();
		await second.goto(origin);
		await second.waitForFunction(async () =>
			(await caches.keys()).some((k) => k.startsWith("payloadproof-test2")),
		);
		await context.setOffline(true);
		await second.reload();
		await expect(second.locator("html")).toHaveAttribute("data-revision", "2");
	} finally {
		await context.close();
		server.closeAllConnections();
		await new Promise((done) => server.close(done));
	}
});
