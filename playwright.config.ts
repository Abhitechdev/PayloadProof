import { defineConfig } from "@playwright/test";
const publicOrigin = process.env.PAYLOADPROOF_PUBLIC_ORIGIN;
export default defineConfig({
	testDir: "tests/browser",
	testIgnore: publicOrigin ? ["**/update.spec.ts"] : [],
	projects: ["chromium", "firefox", "webkit"].map((name) => ({
		name,
		use: { browserName: name as "chromium" | "firefox" | "webkit" },
	})),
	workers: 1,
	reporter: "list",
	webServer: publicOrigin
		? undefined
		: {
				command:
					"node apps/web/node_modules/vite/bin/vite.js preview apps/web --host 127.0.0.1 --port 4179 --strictPort",
				url: "http://127.0.0.1:4179",
				reuseExistingServer: false,
			},
	use: { baseURL: publicOrigin || "http://127.0.0.1:4179", headless: true },
});
