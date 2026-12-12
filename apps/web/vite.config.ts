import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { headers } from "../../vercel.json";

function licenseNotices(fileName: string): Plugin {
	return {
		name: "dependency-notices",
		generateBundle() {
			const notices = new Map<string, string>();
			for (const id of this.getModuleIds()) {
				if (!id.includes("/node_modules/") || id.startsWith("\0")) continue;
				let dir = dirname(id.split("?")[0]);
				while (
					dir !== dirname(dir) &&
					dir.replaceAll("\\", "/").includes("/node_modules/")
				) {
					const manifest = join(dir, "package.json");
					if (existsSync(manifest)) {
						const pkg = JSON.parse(readFileSync(manifest, "utf8"));
						if (pkg.name && pkg.version) {
							const key = pkg.name + "@" + pkg.version;
							const license = [
								"LICENSE",
								"LICENSE.md",
								"LICENSE.txt",
								"License",
							]
								.map((n) => join(dir, n))
								.find(existsSync);
							if (!license) throw Error("Missing dependency notice for " + key);
							notices.set(key, readFileSync(license, "utf8"));
							break;
						}
					}
					dir = dirname(dir);
				}
			}
			if (!notices.size)
				throw Error("Expected dependency notices for " + fileName);
			this.emitFile({
				type: "asset",
				fileName,
				source: [...notices.keys()]
					.sort()
					.map((key) => key + "\n" + notices.get(key))
					.join("\n\n"),
			});
		},
	};
}
export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				landing: fileURLToPath(new URL("./index.html", import.meta.url)),
				workspace: fileURLToPath(
					new URL("./workspace/index.html", import.meta.url),
				),
				guide: fileURLToPath(new URL("./guide/index.html", import.meta.url)),
			},
		},
	},
	worker: { plugins: () => [licenseNotices("worker-notices.txt")] },
	plugins: [
		react(),
		{
			name: "preview-security-headers",
			configurePreviewServer(server) {
				// Mirror the deployment's regex routes in the local browser suite.
				server.middlewares.use((req, res, next) => {
					const path = req.url?.split("?")[0] ?? "/";
					for (const rule of headers) {
						if (new RegExp("^" + rule.source + "$").test(path)) {
							for (const { key, value } of rule.headers) res.setHeader(key, value);
						}
					}
					next();
				});
			},
		},
		{
			name: "static-navigation",
			transformIndexHtml: {
				order: "pre",
				handler(html) {
					const navigation = readFileSync(
						new URL("./src/navigation.html", import.meta.url),
						"utf8",
					);
					return html
						.replace("<!--site-header-->", navigation)
						.replace(
							"<!--site-footer-->",
							readFileSync(
								new URL("./src/footer.html", import.meta.url),
								"utf8",
							),
						);
				},
			},
		},
		licenseNotices("web-notices.txt"),
		{
			name: "offline-shell",
			enforce: "post",
			generateBundle(_options, bundle) {
				const publicFiles = [
					"favicon.svg",
					"icon-license.txt",
					"social-preview.png",
					"sitemap.xml",
					"robots.txt",
				];
				const assets = [
					"/",
					"/guide/",
					"/workspace/",
					...publicFiles.map((name) => "/" + name),
					...Object.keys(bundle)
						.sort()
						.map((key) => "/" + key),
				];
				const hash = createHash("sha256").update(JSON.stringify(assets));
				// Cached responses retain their original headers across deployments.
				hash.update(JSON.stringify(headers));
				for (const key of Object.keys(bundle).sort()) {
					const file = bundle[key];
					hash.update(file.type === "chunk" ? file.code : file.source);
				}
				for (const name of publicFiles)
					hash.update(
						readFileSync(new URL("./public/" + name, import.meta.url)),
					);
				const cache = "payloadproof-" + hash.digest("hex").slice(0, 16);
				this.emitFile({
					type: "asset",
					fileName: "sw.js",
					source: `
const name=${JSON.stringify(cache)}, assets=${JSON.stringify(assets)};
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('payloadproof-')&&key!==name)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method==='GET' && url.origin===self.location.origin && assets.includes(url.pathname))
    e.respondWith(caches.open(name).then(async c=>await c.match(url.pathname)||fetch(e.request)));
});`,
				});
			},
		},
	],
});
