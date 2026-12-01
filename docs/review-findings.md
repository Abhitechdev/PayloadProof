# Independent local review — 2026-12-01

## Resolved

- **P0:** Closed-object optional-property additions/removals could be false-safe. Added directional rules and verified full-object witnesses.
- **P0:** Nested and root-array findings could report fragment witnesses. Witness construction now validates complete root instances.
- **P1:** Generator declaration name accepted unsafe identifiers. Generators now reject them.

## Open

- **P1:** No independently labelled release benchmark yet.
- **P1:** The analysis subset does not resolve local references; `$ref` remains explicit `INCOMPLETE`.
- **P1:** Property names containing literal dots are not yet represented by an escaped report-path syntax; analysis should remain incomplete for that future extension rather than expanding support implicitly.
- **P2:** Theme switching, uploads/downloads, and public utility pages remain unimplemented.
