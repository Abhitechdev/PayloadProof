# Local release candidate v0.1.0-rc.1

**Stage** — Ship and Automate. Local verification passed on source commit `8c452ad` on 2026-12-01. The CLI archive built from the working tree and from an isolated export of that commit had identical SHA-256 hashes.

**Verified** — Fresh frozen dependency installation, production build, lint, type checks, 38 core tests, eight compiled TypeScript/Zod pairs, 288 validator comparisons and 12 Chromium tests. The development and packaged CLI and Action entry points returned 0/1/2/3 as expected. A clean-prefix offline install ran the archived CLI. [Commands and results](codex-evidence/04-test.md) · [Package and checksum](codex-evidence/07-ship.md)

**Correctness** — The frozen corpus classified 250/250 cases as expected. All 100 expected breaks had a witness and 168/168 emitted witnesses replayed correctly. The holdout contained 50 cases from reserved families. [Methodology and limitations](docs/benchmark-methodology.md)

**Next decision** — Owner authorization to create and push the private repository and deploy the public static site on a free host. Hosted CI and public-site smoke tests follow publication. npm publication and repository visibility changes require separate authorization.

**Scope** — Exact validation and proof claims apply to the documented contract subset. Sample comparisons describe observations. The local verification environment was Windows with Chromium and an existing dependency cache. Other browsers and hosted Linux execution remain unverified. [Supported inputs](docs/supported-schema-subset.md)
