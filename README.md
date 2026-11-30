# PayloadProof

**Don't guess compatibility. Prove it.**

Offline-first JSON Schema compatibility checks for API requests, responses, and webhooks. The shared TypeScript engine powers the Vite web application, CLI, and GitHub Action.

## Current supported subset

`type`, nullable type unions, objects/properties/required, arrays/items, enums, selected lower bounds, and deterministic verified witnesses. Composition, references, regex patterns, recursive schemas, and remote resolution deliberately return **INCOMPLETE**.

## Local use

```powershell
pnpm install
pnpm build
pnpm --filter @payloadproof/web dev
pnpm --filter @payloadproof/cli exec payloadproof compare old.json new.json --direction response
```

Privacy: the application sends no payloads remotely. See [SPEC.md](SPEC.md) and the [evidence pack](codex-evidence/README.md).
