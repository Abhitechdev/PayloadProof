# Independent local review

| Finding | Resolution and evidence |
|---|---|
| Closed-object field changes could pass in the wrong direction. | Positive inclusion is required. The frozen development baseline preserves the original misses. [Methodology](benchmark-methodology.md) |
| Nested witnesses could be fragments. | The engine checks each complete value against both roots. The benchmark replayed 168/168 witnesses. |
| Generated declaration names could be unsafe. | The generator checks names before emitting source. Actual TypeScript compilation is part of the artifact suite. |
| OpenAPI parsing could round a numeric token or accept malformed 3.0 child schemas. | Added original-token precision checks, custom dialect rejection and recursive 3.0 shape checks in `ffaaed6`. |
| Single-payload validation labeled a rejected value as a two-contract proof. | In `efe5428`, a validation failure reports the validator error. Contract regressions still carry root-validated witnesses. |
| CLI archive differed after a Windows checkout. | Explicit LF handling for launchers and text; final clean and workspace archives have identical SHA-256. |
| The artifact test initially matched both the user message and serialized report. | Scoped the assertion to the visible finding. Final clean Chromium suite passed. |

Local and remote schema references, custom dialects and compositions remain outside the supported subset. Dedicated SEO utility pages remain deferred. Report paths use AJV instance paths. The initial local RC covered Windows and Chromium. The final release adds the six-runner matrix and three browser engines. [Release results](../codex-evidence/release-verification.md)
