import { defineConfig } from "@playwright/test";
export default defineConfig({
	testDir: "tests/browser",
	workers: 1,
	reporter: "list",
	webServer: {
		command:
			"node apps/web/node_modules/vite/bin/vite.js preview apps/web --host 127.0.0.1 --port 4179 --strictPort",
		url: "http://127.0.0.1:4179",
		reuseExistingServer: false,
	},
	use: { baseURL: "http://127.0.0.1:4179", headless: true },
});
