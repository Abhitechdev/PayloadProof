# Contract regression specification
The shared engine consumes JSON Schema objects and reports directional compatibility under the [supported subset](docs/supported-schema-subset.md). Structural inclusion establishes passes. A breaking finding includes a complete instance and an error from an authoritative receiving validator. Limits and unimplemented semantics produce incomplete analysis. Request and response direction, severity and CI policy are defined in [compatibility rules](docs/compatibility-rules.md).

The static browser workspace runs analysis in a terminable worker. The packaged CLI and Action run analysis in bounded child processes. Inputs require no runtime account, service or API key. The primary benchmark corpus and split are frozen at commit 11760bb.

The workspace accepts explicit schema comparisons, single-payload validation and sample-shape comparison. A rejected payload yields a validator diagnostic. Only schema-to-schema regressions carry two-contract witnesses. Sample mode exports the two inferred shapes. Confirmed contract regressions export a migration checklist and a fixture containing both root contracts, payloads and expected validation outcomes. The CLI exposes selected OpenAPI request, response and POST webhook delivery bodies.


The public site serves a static product overview at /, the full worker-backed editor at /workspace/, and the cached guide at /guide/. The synthetic landing demo runs the same worker as the workspace and links to matching inputs and direction.
