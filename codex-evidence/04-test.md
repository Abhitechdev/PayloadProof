# Release-candidate verification

On 2026-12-01, source commit `efe5428` was exported with `git archive` into an empty temporary directory on Windows. The export contained neither workspace dependencies nor build outputs. Node v26.13.0 and pnpm 11.25.0 ran the following checks.

| Command | Observed result |
|---|---|
| `pnpm install --offline --frozen-lockfile` | 102 packages reused from the local store, zero downloaded. |
| `pnpm run build` | All four workspaces built. Vite emitted the site, worker and service worker. |
| `pnpm run lint` | Checked 17 files. Exit 0. |
| `pnpm run typecheck` | All four workspaces passed. |
| `pnpm run test` | 38/38 tests in six files, including two property tests configured for 30 and 100 trials. Eight generated TS/Zod module pairs compiled. 288/288 runtime comparisons agreed with AJV. Development CLI/Action exits 0/1/2/3 passed. |
| `pnpm run benchmark` | 250/250 expected classifications, 100/100 expected breaks covered, 168/168 emitted proofs replayed. [Full metrics](../docs/benchmark-methodology.md) |
| `pnpm run browser` | 12/12 Chromium tests passed in 13.3 s on the clean export. |
| `pnpm run pack` | Standalone CLI and Action launchers built. |
| `node scripts/integration.mjs release/cli/cli.cjs packages/github-action/dist/launch.cjs` | Both packaged adapters passed all four exit fixtures, including invalid and incomplete inputs. |
| `npm pack ./release/cli --pack-destination release` | Five files in the archive. Its hash matched the workspace archive. |
| `npm install --offline --no-audit --no-fund --prefix <fresh-prefix> ./release/payloadproof-cli-0.1.0-rc.1.tgz` | One package installed. The installed executable printed version 0.1.0-rc.1 and rejected the enum fixture with exit 1 and proof `"refunded"`. |
| `pnpm audit --json` (same lockfile, registry access) | All five severity counts were zero. |

Chromium ran against the production site on loopback. Tests covered the seven viewport widths, keyboard focus and activation, clipboard, download, escaped text, online requests and reload state, offline comparison/validation/export, CLI report parity, worker termination and recovery, service-worker replacement, migration fixture replay and sample-only evidence. Hosted Linux subsequently passed 15/15 Chromium tests. The public deployment passed 14/14 plus a real service-worker upgrade. Firefox and WebKit remain untested. [Release results](release-verification.md)

The original four-test build, the 25-test alpha and the 36-test check at `ffaaed6` are earlier milestones. The archived development benchmark failures remain available in [baseline results](../benchmarks/baseline-development.json).

## Verification after history sanitization

On 2026-12-02 an empty temporary directory received `git archive 17c65f3`. The same release commands above ran on Windows. The offline frozen install reused 102 packages. Build, lint and all four type checks passed. Vitest reported 38/38, generated compilation covered eight TS/Zod pairs and AJV/Zod agreed on 288/288 values. Chromium reported 14/14 in 13.8 seconds against the clean production build. The two additional tests covered JSON/YAML OpenAPI operation selection, invalid paths, demo restoration, guide navigation and cached license notices.

The full corpus matched 250/250. A separate `node benchmarks/run.mjs holdout holdout.json` run matched 50/50, covered 20/20 breaking cases and replayed 30/30 holdout witnesses. The packaged CLI and Action returned all four expected codes. A fresh offline npm install reported v0.1.0-rc.1 and returned exit 1 with proof `"refunded"`. `pnpm audit --json` returned zero for every severity. These checks ran locally.

## Public hardening

All platform jobs exercise inputs in a temporary directory containing spaces and Unicode and repeat all four CLI/Action outcomes for LF and CRLF files. Browser coverage includes Chromium, Firefox and WebKit. The additional independently labeled scenarios cover delivery status, warehouse limits, response and request quantities, and an excluded pattern. [Final release results](release-verification.md) · [Additional cases](../fixtures/evaluation/scenarios.json)

## v0.2.0 redesign

The browser suite includes a delayed upload so each engine exercises the interval between selecting a file and enabling Analyze. [Results and reproduction](v0.2.0-verification.md)
