# PayloadProof v0.1.0-rc.1 release verification

**Verified on 2026-12-02.** The public workspace and guide are live on Vercel Hobby. The deployed application was built from `228dee9f14671cf3f95e1a7aaa6a4506827a0616`. Anonymous clients received HTTP 200 on both pages. At this stage the source and CI logs were private. The public replacement now has its own source history and CI. [Live workspace](https://payloadproof.vercel.app/) · [Usage guide](https://payloadproof.vercel.app/guide/) · [Source commit](https://github.com/Abhitechdev/PayloadProof/commit/228dee9f14671cf3f95e1a7aaa6a4506827a0616) · [Hosted verification](https://github.com/Abhitechdev/PayloadProof-private-archive/actions/runs/46894359810)

## Hosted Linux verification

The standard `ubuntu-latest` job passed in 3m 06s. The workflow used a frozen pnpm installation and checked the production build, lint and all workspace types. [Job log](https://github.com/Abhitechdev/PayloadProof-private-archive/actions/runs/46894359810/job/143506633215)

| Gate | Result |
|---|---|
| Core and property tests | 38/38 tests, including 30 and 100 generated trials in two property tests |
| Generated source and validators | Eight TypeScript/Zod pairs compiled, 288/288 runtime decisions agreed with AJV |
| Frozen benchmark | 250/250 classifications, 100/100 expected breaks covered, 0/100 false-safe outcomes, 25/25 exclusions detected |
| Witness replay | 168/168 emitted witnesses replayed correctly against both root contracts |
| Family-split holdout | 50/50 classifications, 20/20 breaking cases, 30/30 emitted witnesses replayed |
| CLI and Action | Development and packaged launchers returned 0/1/2/3 for compatible, breaking, invalid and incomplete inputs. Actual Action steps exercised all four cases. The standalone CLI installed offline into a fresh prefix. |
| Chromium | 15/15 tests passed against the built site, including controlled service-worker replacement |
| Advisory check | Separate `pnpm audit --json` on the release lockfile exited 0 with zero advisories across all severities |

The first hosted run found 12 pixels of overflow at 320px and an offline assertion that could run before the replacement shell activated. Wrapping the header, bounding the editor grid and testing activation corrected both issues. The previously failing assertions ran on the passing workflow. [Initial failure](https://github.com/Abhitechdev/PayloadProof-private-archive/actions/runs/46814204583) · [First passing revision](https://github.com/Abhitechdev/PayloadProof-private-archive/actions/runs/46814644817)

## Live verification

Vercel assigned the production alias to deployment `dpl_Bs746q9KE7RvcfiAn9qVhyG9F76e`. All 12 served files returned HTTP 200 without credentials and matched the local production build by SHA-256. These included the two HTML pages, JavaScript, CSS, service worker, notices, favicon, robots file, sitemap and the social preview. The canonical links use the verified production alias. [Vercel deployment](https://vercel.com/abhitechdevs-projects/payloadproof/Bs746q9KE7RvcfiAn9qVhyG9F76e) · [Sitemap](https://payloadproof.vercel.app/sitemap.xml) · [Social preview](https://payloadproof.vercel.app/social-preview.png)

With `PAYLOADPROOF_PUBLIC_ORIGIN=https://payloadproof.vercel.app`, `pnpm exec playwright test` passed **14/14** public-site cases in 25.8s. The hosted suite's simulated server update was replaced by a separate check spanning two real production deployments.

- Uploaded YAML and JSON, selected request and response bodies, reproduced a verified break, checked a compatible request, handled a missing operation and restored the demo.
- Replayed exported regression payloads against both schemas. Downloaded TypeScript, Zod, migration and regression artifacts and matched their contents to the displayed files.
- Exercised keyboard focus and activation, clipboard export, theme switching, direct guide navigation, license links and offline reload, validation, comparison and export. The offline report matched the CLI fixture.
- During the online privacy test, the browser observed same-origin GET requests only. The synthetic payload marker stayed out of request URLs, rendered as text and disappeared from the editor on reload. The test recorded no page or browser-console errors.
- Captured seven viewport widths from 320 through 1920 CSS pixels. The phone layout stacks the editors and wraps navigation. Desktop and tablet retain parallel editors. The viewport checks measured no page overflow. [Desktop](screenshots/production-1440.png) · [Tablet](screenshots/production-768.png) · [Phone](screenshots/production-320.png)

## Upgrade of an existing installation

The initial deployment populated `payloadproof-5354dacff5fea55a` in a persistent Chromium profile. An early probe mistook creation of the replacement cache for completion of the update. A diagnostic offline reload still served the original page. The final probe waited for the replacement cache to contain the deployed homepage and for the previous clients to close. Only `payloadproof-17e6c7e0fe2094da` remained. The offline navigation came from the service worker, its HTML matched the live release bytes, and the payment comparison produced a breaking finding. The probe is available for future releases. [Verification script](../scripts/verify-shell-update.mjs)

## Release scope and remaining decisions

The release gates passed for the documented schema subset and the tested Chromium workflows. WebKit, Firefox and physical mobile devices remain unverified. The 250 scenarios include related schema families. GitHub logged a non-failing Node 20 compatibility warning for the checkout, setup-node and pnpm setup actions. [Supported subset](../docs/supported-schema-subset.md) · [Benchmark methodology](../docs/benchmark-methodology.md)

The public demo is ready for technical review. Repository visibility is private, so competition reviewers need access to read the evidence and CI logs. The owner decides whether to open-source it, whether to publish to npm, and whether to submit after checking eligibility and attendance. The local CLI archive remains available. [Submission draft](../SUBMISSION.md)
