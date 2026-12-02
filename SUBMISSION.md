# PayloadProof — Offline-First API Contract Regression Guard with Verified Breaking-Change Detection

**v0.1.0-rc.1** compares directional API contracts and returns a complete JSON value that reproduces a verified break. The browser app, CLI and GitHub Action share the same engine. The browser exports TypeScript, Zod validators, migration checklists and replayable regression fixtures. [Public website](https://payloadproof.vercel.app/) · [Usage guide](https://payloadproof.vercel.app/guide/)

The release matched 250/250 classifications on its frozen corpus. All 100 expected breaks had a witness, and separate validators replayed 168/168 emitted witnesses. Hosted Ubuntu CI passed, and 14 Chromium cases passed on the public site. The benchmark and browser support boundaries are documented. [Verification report](codex-evidence/release-verification.md) · [Methodology](docs/benchmark-methodology.md) · [Supported inputs](docs/supported-schema-subset.md)

The source, CI logs and lifecycle evidence currently require repository access. The entrant controls reviewer access, eligibility and attendance verification, personal fields and submission. [Private repository](https://github.com/Abhitechdev/PayloadProof) · [Hosted CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/46894359810) · [Desktop screenshot](codex-evidence/screenshots/production-1440.png)

[Understand](codex-evidence/01-understand.md) · [Plan](codex-evidence/02-plan.md) · [Build](codex-evidence/03-build.md) · [Test](codex-evidence/04-test.md) · [Review](codex-evidence/05-review.md) · [Document](codex-evidence/06-document.md) · [Ship](codex-evidence/07-ship.md) · [Automate](codex-evidence/08-automate.md)

Codex used Git, the GitHub and Vercel tools, PowerShell, TypeScript, AJV, Vitest, Playwright and direct screenshot inspection. The CLI archive and checksum are recorded in [Ship](codex-evidence/07-ship.md).
