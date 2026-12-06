# PayloadProof — offline API contract regression guard

PayloadProof compares two versions of an API contract in the direction data actually travels. When it finds a break, it provides a complete JSON payload that the source accepts and the receiver rejects. The browser, CLI and GitHub Action use the same engine. [Three-minute live demo](docs/demo-script.md) · [Five-minute walkthrough](docs/evaluation-guide.md)

## Submission form

| Required field | Value or owner action |
|---|---|
| Name | Entrant supplies their name privately. |
| Codex Account Email | Entrant enters the address used for Codex registration. |
| Workshop Attendance Date | Entrant supplies the actual date and checks their one-month deadline. |
| Project Title | PayloadProof — Offline API Contract Regression Guard |
| GitHub Repository Link | [Public source, history, AGENTS.md and tests](https://github.com/Abhitechdev/PayloadProof) |
| Codex Evidence Pack Link | [Eight lifecycle records](https://github.com/Abhitechdev/PayloadProof/tree/master/codex-evidence) |
| Live Project URL / Runnable Release Link | [Live product](https://payloadproof.vercel.app/) · [Contract workspace](https://payloadproof.vercel.app/workspace/) |

The form requires an individual, new project begun during the entrant's challenge window, all eight lifecycle stages, accessible source and history, and a live or runnable project. It excludes confidential employer code, customer data and credentials. The program page describes an invitation for working software professionals with at least one year of full-time experience. The entrant must confirm their own eligibility, attendance, individual authorship, timing and right to publish before submitting. The personal fields and submission are under the entrant's control. [Official program](https://www.geeksforgeeks.org/build-with-codex) · [Official form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform)

## Technical evidence

The frozen benchmark matched 250/250 labels. All 100 expected breaks produced witnesses and 168/168 witnesses replayed. Five subsequent evaluation cases are tracked separately. The release report records the supported platforms, browser checks, release version and limitations. [v0.2.0 verification](codex-evidence/v0.2.0-verification.md) · [Release-tag CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/47489142632) · [Demo script](docs/demo-script.md)

Codex used the shell, Git, GitHub CLI, Vercel CLI, source editing, Playwright and screenshot inspection. This hardening session identified the assistant as Codex based on GPT-6. Earlier sessions did not record a verifiable model variant. Available skills and actual use are recorded separately. [Skills audit](codex-evidence/skills-used.md) · [Architectural decision](docs/architecture-decisions/001-direction-and-witnesses.md)


The v0.2.0 redesign adds a live directional webhook demo, dedicated contract workspace and selectable proof inspector. [Design audit and screenshots](docs/design-redesign.md)
