# Session log

- Inspected the empty repository and local runtime.
- Began the PayloadProof monorepo foundation.
- Implemented and verified the first shared-core, browser, CLI, and Action MVP.
- Configured repository-local Git identity only, created initial commit `52ae741`, then hardening commit `bf48f36`.
- Added and verified restricted OpenAPI extraction, parser controls, generated Zod parity fixture, Playwright browser/offline tests, and Action wrapper exit behavior.

- Froze benchmark labels and the family holdout in `11760bb`. Retained the failing initial development report. Built and verified the RC in `31211b1`.
- Reproduced malformed OpenAPI input handling, hardened normalization and ran the packaged CLI and Action in `ffaaed6`.
- Corrected single-payload proof labeling, added sample inference and browser migration/fixture export, exercised webhook CLI selection and normalized launcher line endings in `efe5428`.
- Rebuilt that revision from a clean source export, installed the archive offline, checked its hash against the workspace build, inspected all seven screenshots and completed the research and release evidence. [Results](04-test.md)

- 2026-12-02. Verified a restricted local backup, sanitized one retired browser path with owner approval and updated historical references. Created the private repository, verified source 17c65f3 from a clean export and pushed only master with Actions disabled at the owner's request. [Audit](history-sanitization.md)

## 2026-12-02 hosted and public release

Hosted Linux passed on `228dee9`. The public-origin Playwright suite passed 14/14, and the persistent-profile upgrade probe confirmed that the released homepage and contract comparison worked offline after the previous cache was removed. [Commands, run links and scope](release-verification.md)

## 2026-12-04 public release

The independent public repository uses the confirmed GitHub noreply identity. The Vercel integration points to its repository ID. Test-driven corrections covered the Windows npm local-prefix launcher and clipboard newline conventions. All frozen labels remain unchanged. Five new cases are separately evaluated. [Public release report](release-verification.md) · [Privacy audit](history-sanitization.md)

## 2026-12-05 website redesign

The first anonymous production run exposed a file-read race after green CI. A deterministic regression now checks each browser engine. The release report records the revisions, screenshots, packaged CLI and production cache transitions. [v0.2.0 verification](v0.2.0-verification.md)

## 2026-12-06 competition walkthrough rehearsal

Chromium followed the public homepage into the workspace and downloaded `regression.json`. For `PP-ENUM` at `/status`, replay of `{"status":"refunded"}` against the enclosed contracts returned baseline fail and candidate pass. Loading the expanded webhook demo produced a witness with both amount and status. Reloading the original demo URL offline restored the single-field proof. The locally installed v0.2.0 CLI returned exits 1 and 0 for the two status comparisons, and exit 1 for the inventory OpenAPI example. Both tagged inventory downloads matched the tested files byte for byte. [Walkthrough](../docs/demo-script.md)

## 2026-12-07 public navigation

A protected preview exercised the new landing lesson, integration tabs, workspace proof and mobile guide. All six feature jobs passed before promotion. The public check matched all 18 assets and verified a real upgrade from the previously installed shell. [Website verification](navigation-verification.md)
