# Contract regression specification
The shared engine consumes JSON Schema objects and reports directional compatibility under the [supported subset](docs/supported-schema-subset.md). Structural inclusion establishes passes. A breaking finding includes a complete instance and an error from an authoritative receiving validator. Limits and unimplemented semantics produce incomplete analysis. Request and response direction, severity and CI policy are defined in [compatibility rules](docs/compatibility-rules.md).

The static browser workspace runs analysis in a terminable worker. The packaged CLI and Action run analysis in bounded child processes. Inputs require no runtime account, service or API key. The primary benchmark corpus and split are frozen at commit 268b1c6.
