# Website and workspace redesign

## Baseline

On the live v0.1.0 homepage, Chromium at 1440 and 390 CSS pixels opened directly into an editor. The first screen offered no repository navigation or explanation of the difference between detecting a change and proving it. Desktop used equal-width panels for the long report and a short file list, leaving the files column mostly empty. On the phone the first witness appeared after two full editors. Rule IDs and validator diagnostics were visible, but copying a witness required extracting it from the report. Browser-native upload buttons omitted size and format guidance, and editing offered no formatting or line numbers. The theme and guide controls were keyboard accessible. The two-column desktop comparison and native text input are worth preserving. [Desktop baseline](../codex-evidence/screenshots/v02/before-1440.png) · [Phone baseline](../codex-evidence/screenshots/v02/before-390.png)

## Design decisions

Use a static product introduction at the root with an embedded synthetic payment comparison run in the existing worker. Give developers a direct workspace route, link the guide both ways, and keep navigation useful offline. Put the versioned baseline, candidate and directional outcome together in the demo. Present findings as selectable proofs, with actual root validation outcomes, relevant constraints and export controls. Keep disclosure controls for generated files. Use native textareas with a scroll-synchronized line gutter, bounded uploads and explicit format, copy and clear actions. Use local system fonts, a solid ink surface and a high-contrast green action color.

The requested UI/UX Pro Max, Taste, Anti-Slop, Ponytail and Playwright skills were absent from the host catalog and local skill directories. Product Design audit instructions and all six PayloadProof skills were available. Playwright itself is installed and used for real browser execution. This audit is an engineering review of observed screens, without external user testing.


## Browser iteration

The first desktop render placed the direction-sensitive payment comparison beside the headline. On a 390px phone the supporting metadata wrapped before the available space was used. Removing the artificial line limit improved it. The workshop view shows a text label, pointer and rule for each finding; selection now has a leading border, stronger pointer and trailing indicator. A jump link makes results reachable without scrolling through both editors again. The native editor uses a syntax overlay for bounded JSON inputs and plain editable text for YAML and larger inputs.

Keyboard review found that WebKit's native Tab sequence can prioritize form controls. The regression checks a reachable control, then verifies Enter activates the theme button. Chromium and Firefox check the first navigation link. Axe checks the rendered landing page, guide and the workspace with results in both themes on Chromium at 320px. This is targeted automated coverage. Physical devices, branded Safari and screen-reader usability remain unverified. [Desktop redesign](../codex-evidence/screenshots/v02/local-landing-1440.png) · [Mobile redesign](../codex-evidence/screenshots/v02/local-landing-390.png) · [Workspace](../codex-evidence/screenshots/v02/workspace-1440.png)

On the first redesign build, all 54 Playwright cases passed across the three engines, including the accessibility audit. The route/fragment check validated 55 static anchors and 13 distinct external destinations. The measured muted text/background ratios were 7.09:1 in light mode and 9.09:1 in dark mode. Primary button text measured 12.71:1, and editor string tokens measured 12.33:1. These figures apply to the stated color pairs.

The upload fix added a controlled file-read test in each browser engine, bringing the local suite to 57 passing checks. The public verification report traces the original production failure through its fix. [Release evidence](../codex-evidence/v0.2.0-verification.md)
