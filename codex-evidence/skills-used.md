# Skills used

- `sites`: inspected because this request includes a browser product. The project uses a local Vite workspace rather than a hosted Sites deployment; deployment requires approval.
- 2026-11-30 discovery audit: UI/UX Pro Max, Taste, Anti-Slop, Ponytail, and Playwright were not installed or listed among discovered skills. They have not been used.
- `payloadproof-contract-engineering`: created repository-locally at `.codex/skills/` for bounded directional compatibility and verified-witness rules.
- `payloadproof-evidence`: created repository-locally at `.codex/skills/` for factual lifecycle records.
- No third-party skill was installed: their source and executable contents were not independently reviewed.

## Follow-up audit — 2026-12-01

- Inspected upstream repository pages for UI/UX Pro Max, Taste, Anti-Slop, Ponytail, and the archived OpenAI skills catalog. None is installed/discovered in this session.
- Taste documents a `npx skills` installation route and shell hook; it was not executed. Its full broad visual prescriptions are not adopted because they conflict with PayloadProof's compact, product-first utility requirements.
- The OpenAI catalog states it is deprecated in favor of the OpenAI Plugins repository. No plugin installation was attempted.

Four script-free skills were created under .agents/skills in commit 11760bb. The official quick_validate.py returned “Skill is valid!” for all four directories. Design-quality criteria were applied to seven inspected screenshots. Clean-code criteria informed removal of duplicate compatibility logic. Security criteria informed the worker, input bounds and reduced Action dependencies. Release-gate criteria informed the frozen benchmark and the distinction between local verification and hosted execution. These were applied directly in this session. Automatic discovery in a fresh chat was not tested. The existing contract and evidence skills remain in .codex/skills.

## Release-session discovery

The host skill catalog listed all six PayloadProof skills. A filesystem check found the four project skills in `.agents/skills` and the contract and evidence skills in `.codex/skills`. The requested UI/UX Pro Max, Taste, Anti-Slop, Ponytail and Playwright skills were absent from the catalog and the project/user skill-directory check. Playwright 1.65.1 was installed and executed as a test dependency. The release pass used the project contract, evidence, design-quality and release-gate instructions directly.

## Public hardening

The session applied the repository security, design-quality, evidence and release-gate instructions, and the Vercel deployment/CI skill. Browser execution used the Playwright dependency. Codex ran shell and Git commands, inspected actual provider responses and reviewed production screenshots. The host identified this assistant as Codex based on GPT-6.


## v0.2.0 redesign

The Product Design index and audit skill informed direct observation of the initial desktop and phone flows. The six project skills guided design, code structure, contract semantics, privacy, release checks and evidence. Playwright ran as an installed test dependency. The third-party skill names and the standalone Playwright skill were absent from the project/user directories and host catalog. The build vendors selected SVG paths from the pinned Lucide 0.468.0 distribution with its license. Axe-core is a development-only dependency. [Audit and screenshots](../docs/design-redesign.md)

## Navigation and guide update

Used the verified PayloadProof design-quality, clean-code, security, contract-engineering, release-gate and evidence skills. Product Design audit guidance informed the screenshot review. Playwright ran as the installed project dependency. UI/UX Pro Max, Taste, Anti-Slop, Ponytail and a standalone Playwright skill were absent from the available catalog and inspected skill directories.
