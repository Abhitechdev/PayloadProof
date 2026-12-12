# Review evidence

## Security maintenance on 2026-12-12

The [initial CodeQL run](https://github.com/Abhitechdev/PayloadProof/actions/runs/48980518066) reported two findings in test infrastructure. The offline upgrade server now serves a snapshot of build files from memory. The integration test builds LF and CRLF fixtures by joining lines. The CI workflow pins the three external actions to the upstream commits for checkout v6.1.0, setup-node v6.5.0 and pnpm/action-setup v6.1.1.

On the security branch based on `e7d99b7`, `npm run build` succeeded and `pnpm exec playwright test --grep 'isolated analysis|busy worker|new shell|accessibility audit|online analysis' --max-failures=3` passed 15/15 local checks across Chromium, Firefox and WebKit. The tests verify browser policies, worker recovery, offline upgrades, accessibility and local handling of input. The deployed cache before this update was `payloadproof-0322b6ba8014de9d`.

## Scope

Independent local source and evidence audit performed on 2026-12-01.

## Confirmed

- Git history contains the previously reported initial, hardening, and status commits.
- Existing TypeScript checks, 19 core tests, and production browser build were reproduced before changes.
- The original test suite did not cover closed-object property additions/removals or complete nested/root-array witnesses.

## Findings and correction

- P0 false-safe risk for properties added to a candidate response with a closed baseline, and removed from a candidate request with a closed candidate: corrected with directional rules and full-instance verification.
- P0 nested/root-array witness fragments: corrected so reported witnesses validate as whole instances at the root contract level.
- P1 generated declaration name injection: corrected through TypeScript identifier validation.

## Verification after correction

25 core tests pass, including 130 bounded property checks. No claim is made that this substitutes for the required independently labelled 250-case benchmark.

## Final release review

The seven production screenshots were inspected again after the final artifact changes. Desktop and tablet show parallel editors, proof values and five artifact controls. At 390 and 320 CSS pixels the editors and outputs stack; text wraps and the page fits the viewport. Playwright verified the focus target and keyboard activation. Computed contrast from the shipped CSS color pairs was 7.09:1 or higher for the measured body, severity, primary button and editor text in the two themes. These checks cover the specified color pairs and workflows. [Screenshots](screenshots/) · [Resolved findings](../docs/review-findings.md)

## Private publication review

The owner authorized redaction of one retired Windows path. The rewritten ten-commit history passed the second scan, and source revision 17c65f3 passed another scan over 212 text blobs and filenames. The original historical screenshot inventory contained 15 unique synthetic application captures. The release browser run refreshed seven widths. Desktop, tablet and phone captures showed the restored-demo control, guide navigation, visible findings and export controls. These captures came from a loopback production build. The subsequent public-site review covered seven viewport widths, uploads, exported files, offline behavior and network privacy. [Public-site review and captures](release-verification.md#live-verification) [Sanitization audit](history-sanitization.md) · [Screenshots](screenshots/)

## Public workspace review

The original live screenshots showed two barriers for a first-time developer. The starting screen described contract direction but did not tell readers that the payment demo was ready to analyze. Findings displayed a JSON witness without identifying which schema accepted it. The revised workspace gives a first action and places direction-specific acceptance and rejection text beside each complete witness. Clipboard success is announced and a fallback handles native write failures. The guide links to source and feedback, and now walks through the payment example. The live review inspected stacked phone editors and the side-by-side tablet and desktop layouts. [Phone](screenshots/production-390.png) · [Tablet](screenshots/production-768.png) · [Desktop](screenshots/production-1440.png)

## v0.2.0 interface

The review compared the prior homepage with the redesigned landing page and workspace at desktop and phone sizes. [Observations and screenshots](../docs/design-redesign.md)
