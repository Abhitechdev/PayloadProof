# Build evidence

## Objective

Create a shared offline JSON Schema regression engine and three delivery adapters.

## Changed areas

- `packages/core`: comparison, AJV-backed witness verification, TypeScript/Zod artifacts, tests.
- `apps/web`: Vite comparison workspace.
- `packages/cli`, `packages/github-action`: thin adapters.

## Executed verification

- `tsc -p packages/core/tsconfig.json` — passed.
- `vitest run` in core — 4 tests passed.
- CLI synthetic enum expansion comparison — returned `fail`, `PP-ENUM`, proof `"refunded"`.
- Vite production build — passed; output emitted under `apps/web/dist`.
- Playwright: 2/2 passed against a loopback-only Vite preview. This included a screenshot-backed regression workflow and cached-shell reload after the context was set offline.

## Limitations

OpenAPI support is intentionally restricted to tested inline OpenAPI 3.0/3.1 JSON media schemas. At this stage the benchmark and external deployment were still pending. The released version retains restricted OpenAPI support. [Final benchmark and deployment](release-verification.md)

## Release implementation

The four-test result above is the initial build milestone. Commit `11760bb` froze the independently labeled benchmark, `31211b1` integrated the bounded engine and release tools, `ffaaed6` tightened OpenAPI parsing and verified packaged entry points, and `efe5428` added sample observation and replayable migration exports. [Final verification](04-test.md)

## Public release implementation

Commit `12b0796` added the six-runner matrix, three browser projects, first-use and witness guidance, issue templates and an external evaluator corpus. Commit `5c926a8` fixed Windows installation checks and native clipboard line endings. Commit `483fbe3` orders assets when hashing the service-worker cache and includes the favicon in the cache version. [Public release report](release-verification.md)
