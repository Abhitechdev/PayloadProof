# Test evidence

## Commands and observed results

- Core `vitest run packages/core/src`: 19 tests passed across directional rules, unsupported scope, parser controls, restricted OpenAPI extraction, and generator parity.
- TypeScript compiler checks passed for core, CLI, Action, and web workspaces after the parity fixture was added.
- Playwright against loopback `http://127.0.0.1:4173`: 2 tests passed. The checks covered visible proof rendering and reloading the controlled cached shell after setting the browser context offline.
- Action wrapper: synthetic breaking fixture exited `1`; compatible fixture exited `0`.

## Known limits

This is not yet a comprehensive security suite or a release benchmark. The browser’s service worker is a cache-first app-shell implementation; update strategy and multi-tab behavior are not yet tested.
