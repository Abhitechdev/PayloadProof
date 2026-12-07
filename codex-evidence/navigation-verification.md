# Public website navigation and product experience

## Design review

The previous homepage had no direct route to features or use cases, the guide had no section index, and the workspace held the only theme control. The original payment comparison and editable workspace already worked. The update gives each page a common header and footer, makes guide topics directly linkable, and uses one worker result to keep the hero and direction lesson in sync. Inspect in workspace carries the selected direction and example in the URL.

| Page | Previous production | New desktop | New phone |
|---|---|---|---|
| Homepage | [Before](screenshots/navigation/before-home.png) | [1440 px](screenshots/navigation/home-1440.png) | [390 px](screenshots/navigation/home-390.png) |
| Guide | [Before](screenshots/navigation/before-guide.png) | [1440 px](screenshots/navigation/guide-1440.png) | [390 px](screenshots/navigation/guide-390.png) |
| Workspace | [Before](screenshots/navigation/before-workspace.png) | [1440 px](screenshots/navigation/workspace-1440.png) | [390 px](screenshots/navigation/workspace-390.png) |

The review covered 320, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels. The hero's reading link gets its own line at smaller widths. The mobile menu moves focus to its first link and Escape returns focus to the opener. The guide collapses its index on phones. An axe run found that the long workflow's scroll region needed keyboard focus. Its code block now accepts Tab. WebKit's first Tab on the desktop workspace can focus the native Developer disclosure. The keyboard regression recognizes and exercises that control. [Screenshots](screenshots/navigation) · [Skills used](skills-used.md)

## Interaction and packaging checks

The rendered [interaction inventory](navigation-inventory.md) records 247 entries across all three routes, including dynamically generated workspace controls. All 15 distinct external destinations returned HTTP 200. Anonymous visitors to the two issue forms reached GitHub sign-in. Tests cover the 12 FAQ disclosures, menu dismissal, internal fragment destinations, copied snippets, directional payment results, visible artifact bytes and offline user workflows. The live assessment uses synthetic inputs. Physical devices, branded Safari and screen-reader user sessions remain unverified.

Local build, type checking and lint passed. The 38 core tests passed, eight generated TypeScript/Zod pairs compiled, and all 288 parity comparisons agreed. The frozen benchmark reproduced 250/250 labels, 100/100 expected breaks and 168/168 replayed witnesses. The 50-case holdout and five separately labeled evaluation cases passed. The packaged CLI and Action returned the expected exit codes 0, 1, 2 and 3. The original v0.2.0 archive installed offline into a fresh directory and its SHA-256 matched the published release.

The CLI example was also run from an installation of the actual GitHub release URL. It reported version 0.2.0, returned exit 1 for the breaking response example, and produced TypeScript and Zod source for the documented generator commands. The published Action example builds the tagged checkout and compares user-selected fixture paths. Hosted CI exercises the packaged Action on six runners. [Versioned benchmark and packaging results](v0.2.0-verification.md)

## Final build and preview

Application commit `2e18922` passed type checking, lint and 66/66 local Playwright cases in Chromium, Firefox and WebKit. A preliminary run against a directory being rebuilt timed out looking for the workspace in Firefox. The complete run against a fixed set of build files passed. The final Chromium axe check covered the three pages at 320 and 1440 pixels, each in light and dark themes. All 12 states passed the selected automated WCAG 2.0/2.1 A and AA rules after correcting low-contrast witness captions in light mode and active workspace link text in dark mode.

Before promotion, the protected Vercel Hobby preview served the feature commit and passed the interactive payment and integration tabs, workspace proof, mobile menu and guide smoke test. Service workers were disabled in this authenticated smoke test so preview authentication stayed confined to the preview origin. Offline behavior was tested independently. [Preview](https://payloadproof-h3ydn0kqf-abhitechdevs-projects.vercel.app) · [Desktop capture](screenshots/navigation/preview-desktop.png) · [Phone capture](screenshots/navigation/preview-workspace-mobile.png) · [Feature CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/47818996797)

## Public deployment

On 2026-12-07 the existing Hobby project promoted application commit `2e18922` in deployment `dpl_CAthKzwqs1kzhHSaxWSUNhWPudt4`. Anonymous HTTP requests returned all 18 production files byte-for-byte by SHA-256. A persistent Chromium profile upgraded from `payloadproof-dfad2057a4a68fcd` to `payloadproof-0322b6ba8014de9d`. After the old cache retired, the browser disconnected, reloaded the exact new homepage bytes, opened the workspace and ran a successful comparison. [Production CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/47820120177) · [Mobile menu](screenshots/navigation/live-mobile-menu.png) · [Mobile CLI guide](screenshots/navigation/live-mobile-cli.png) · [Live direction lesson](screenshots/navigation/live-direction.png)

The anonymous production browser run passed **63/63 cases** in 3.3 minutes, with 21 per engine. The three local-only upgrade simulations account for the difference from the 66-case local suite. The public run covered the 12 accessibility states, uploads and offline validation, exported artifact contents, clipboard behavior, CLI parity and request privacy.

To reproduce, run `pnpm build`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm benchmark` and `pnpm browser`. Set `PAYLOADPROOF_PUBLIC_ORIGIN=https://payloadproof.vercel.app` for public browser checks. For a cross-deployment test, use the same profile with `node scripts/verify-shell-update.mjs before https://payloadproof.vercel.app PROFILE` before publishing and the corresponding `after` command afterward.
