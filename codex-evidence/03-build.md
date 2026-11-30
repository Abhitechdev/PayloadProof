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

## Limitations

Browser automation, offline service-worker verification, full OpenAPI normalization, and benchmark suite are not yet implemented. Publishing and deployment have not been attempted.
