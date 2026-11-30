# Plan evidence

## Objective

Specify a deterministic, browser/CLI/Action-shared core without runtime services.

## Decisions

- TypeScript pnpm workspace; React/Vite browser adapter; Commander CLI; AJV validation.
- Directional comparison semantics are part of the report, not a display option.
- Unsupported keywords produce `INCOMPLETE`; CI fails closed.
- Witnesses are candidate JSON values verified by AJV against baseline/candidate schemas.

## Acceptance gates

Core unit and property-style cases, generator compilation/parity, CLI/browser parity, action behavior, browser automation, offline cache check, security limits, and a separately labeled benchmark must be evidenced before a local release is called production-ready.

## Known plan gap

Version pinning is currently semver-range based and must be tightened for a release lockfile audit.
