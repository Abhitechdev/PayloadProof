import { createHash } from "node:crypto";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
	plugins: [
		react(),
		{
			name: "offline-shell",
			enforce: "post",
			generateBundle(_options, bundle) {
				const assets = [
					"/",
					...Object.keys(bundle)
						.sort()
						.map((key) => "/" + key),
				];
				const hash = createHash("sha256").update(JSON.stringify(assets));
				for (const file of Object.values(bundle))
					hash.update(file.type === "chunk" ? file.code : file.source);
				const cache = "payloadproof-" + hash.digest("hex").slice(0, 16);
				this.emitFile({
					type: "asset",
					fileName: "sw.js",
					source: `
const name=${JSON.stringify(cache)}, assets=${JSON.stringify(assets)};
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets))));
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
