# Release-candidate verification

On 2026-12-01, source commit `8c452ad` was exported with `git archive` into an empty temporary directory on Windows. The export contained neither workspace dependencies nor build outputs. Node v26.13.0 and pnpm 11.25.0 ran the following checks.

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

Chromium ran against the production site on loopback. Tests covered the seven viewport widths, keyboard focus and activation, clipboard, download, escaped text, online requests and reload state, offline comparison/validation/export, CLI report parity, worker termination and recovery, service-worker replacement, migration fixture replay and sample-only evidence. Hosted CI and other browser engines are outstanding.

The original four-test build, the 25-test alpha and the 36-test check at `af42144` are earlier milestones. The archived development benchmark failures remain available in [baseline results](../benchmarks/baseline-development.json).
