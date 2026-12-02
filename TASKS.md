# Release tasks

| ID | Stage | Priority | Depends on | Status | Acceptance and evidence |
|---|---|---|---|---|---|
| R1 | Understand | P0 | Master prompt | VERIFIED | First-party research, name check outcomes and hypotheses recorded in [Understand](codex-evidence/01-understand.md). |
| R2 | Plan | P0 | R1 | VERIFIED | Direction, subset, trust boundaries and acceptance gates in [Plan](codex-evidence/02-plan.md). |
| R3 | Build | P0 | R2 | VERIFIED | Three adapters, six project skills, sample inference, explicit scope and migration artifacts. [Build](codex-evidence/03-build.md) · [Skills](codex-evidence/skills-used.md) |
| R4 | Test | P0 | R3 | VERIFIED | Core suite, frozen corpus, generator parity, bounded inputs, browser/CLI parity and both packaged launchers. [Results](codex-evidence/04-test.md) |
| R5 | Review | P0 | R4 | VERIFIED | Seven screenshot widths inspected, privacy and offline workflows tested. [Review](codex-evidence/05-review.md) |
| R6 | Document | P0 | R4 | VERIFIED | Usage, scope, benchmark and demo linked in [README](README.md). |
| R7 | Ship locally | P0 | R5, R6 | VERIFIED | Clean source export and offline CLI install, version, breaking exit and archive hash. [Ship](codex-evidence/07-ship.md) |
| R8 | Publish | P0 | R7, owner approval | BLOCKED | Push private repository and deploy public site after approval. |
| R9 | Automate | P0 | R8 | IMPLEMENTED | Read-only workflow prepared. First hosted result and public URL checks pending. [Automate](codex-evidence/08-automate.md) |
