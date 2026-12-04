# PayloadProof v0.1.0 release verification

On 2026-12-04 the stable application at `483fbe3e66f8e2024eb8a9dd9a4f7081b22acad6` passed the public release checks. The static Vercel Hobby project serves the workspace and guide without authentication. The independently created public source repository is Apache-2.0 licensed. [Public source](https://github.com/Abhitechdev/PayloadProof) · [Live workspace](https://payloadproof.vercel.app/) · [Usage guide](https://payloadproof.vercel.app/guide/) · [Public run](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878)

## Platform and packaging checks

| OS | x64 | ARM64 |
|---|---|---|
| Ubuntu | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938758) | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938623) |
| Windows | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938759) | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938697) |
| macOS | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938440) | [Passed](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878/job/144845938665) |

Each job checked the native Node architecture, installed the frozen lockfile, built all workspaces, ran type and lint checks, compiled generated artifacts and exercised the packaged CLI and Action launchers. The exit-code tests repeated 0/1/2/3 with LF and CRLF files in a path with spaces and Unicode. Real Action steps checked compatible, breaking, invalid and unsupported inputs. The CLI installed offline into a fresh prefix and the installed launcher reported 0.1.0. Checkout, Node setup and pnpm setup use their Node 24 action releases. The earlier matrix found a wrong Windows shim path. The corrected workflow passed on both Windows architectures. [Initial matrix](https://github.com/Abhitechdev/PayloadProof/actions/runs/46901308681) · [Correction](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274506915)

The local stable archive contains the launcher, bundled command, manifest, Apache license and third-party notices. Its SHA-256 is `8ca7121afaf6553b04b7ad5e5d66687d3ae545b6a86abcf206c1817b16f9aa9d`. An independent local Windows installation under a new prefix returned version 0.1.0 and exit 1 on the breaking fixture. [Release downloads](https://github.com/Abhitechdev/PayloadProof/releases/tag/v0.1.0)

## Correctness

| Check | Observed outcome |
|---|---|
| Core and generators | 38/38 core tests, 130 property trials, eight compiled TypeScript/Zod pairs and 288/288 AJV/Zod decisions in agreement |
| Frozen corpus | 250/250 classifications; 100/100 expected breaks produced witnesses, 0/100 were classified safe, 168/168 emitted witnesses replayed, 25/25 exclusions detected |
| Family holdout | 50/50 classifications, 20/20 expected breaks and 30/30 witnesses replayed |
| Supplemental evaluation | 5/5 separately specified synthetic cases. The runner checked the supplied breaking examples and the engine's witnesses against both contracts. |

The benchmark includes related schema families. Its corpus and results remain distinct from the later evaluation scenarios. [Benchmark methodology](../docs/benchmark-methodology.md) · [External evaluation](../docs/evaluation-guide.md) · [Supported subset](../docs/supported-schema-subset.md)

## Live verification

The Vercel integration identified repository 1480826130 and built stable source `483fbe3` in deployment `dpl_EkvjmQSbajnDy4RegLC1p8WTVJ7P`. All 12 served files returned HTTP 200 anonymously and matched the local production files by SHA-256. The check covered both pages, scripts, styles, license notices, worker, favicon, robots policy, sitemap and social image. The two canonical URLs and Open Graph URLs matched their public routes. The guide linked to the public repository and its bug/feature forms. [Deployment](https://vercel.com/abhitechdevs-projects/payloadproof/EkvjmQSbajnDy4RegLC1p8WTVJ7P) · [Sitemap](https://payloadproof.vercel.app/sitemap.xml) · [Feedback](https://github.com/Abhitechdev/PayloadProof/issues/new/choose)

| Playwright engine | Hosted Ubuntu x64, production build | Public origin, Windows host |
|---|---:|---:|
| Chromium | 15/15 | 14/14 |
| Firefox | 15/15 | 14/14 |
| WebKit | 15/15 | 14/14 |

The hosted build suite passed 45/45 in 52.4 seconds. The public-origin run passed 42/42 in 1.2 minutes. Tests exercised uploads of JSON/YAML, direction selection, proof display, invalid-input recovery, schema validation, worker timeout and recovery, file content downloads, keyboard activation, clipboard feedback, widths from 320 to 1920 CSS pixels and service-worker-backed offline analysis, guide and exports. Chromium also read back the copied report and compared it with the rendered text after normalizing platform line endings. Firefox and WebKit verified successful copy feedback. The privacy scenario observed only same-origin GETs, no marker in request URLs, no console/page errors and no persisted input after reload. [Browser tests](../tests/browser) · [Desktop](screenshots/production-1440.png) · [Tablet](screenshots/production-768.png) · [Phone](screenshots/production-390.png)

A separate persistent-profile check spanned two real deployments. The old shell `payloadproof-4aeb09314eafe813` was replaced by `payloadproof-53b22e702a276cba`. After closing old clients and disconnecting, the service worker served the exact released homepage and successfully analyzed the payment contracts. The only earlier Windows/Vercel byte difference was a nondeterministic cache identifier. Ordering build assets before hashing resolved it. [Upgrade probe](../scripts/verify-shell-update.mjs)

## Security, privacy and competition

The lockfile advisory check returned zero known advisories across all severities. The license inventory included 85 MIT entries, two MIT-or-Apache, six Apache-2.0, six ISC, two BSD-3-Clause and one CC-BY-4.0. Bundled browser/worker and CLI notices accompany their artifacts. The replacement uses noreply author metadata. All superseded commits returned no match when queried anonymously. The original repository, CI logs and local backup remain private. [Privacy audit](history-sanitization.md) · [Threat model](../docs/threat-model.md)

The technical submission materials are ready. The entrant must confirm eligibility, attendance, individual work and their one-month window and enter their personal details. WebKit testing covers the Playwright engine. Branded Safari, physical devices, assistive technology and OS versions outside the named runners remain unverified. Browser-engine tests ran on Ubuntu x64 and a Windows host; the six-platform matrix covers the CLI, Action and generated artifacts. No competition form was submitted. [Submission draft](../SUBMISSION.md) · [Historical RC verification](rc1-verification.md)
