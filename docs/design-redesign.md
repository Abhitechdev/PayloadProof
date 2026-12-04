# Website and workspace redesign

## Baseline

On the live v0.1.0 homepage, Chromium at 1440 and 390 CSS pixels opened directly into an editor. The first screen offered no repository navigation or explanation of the difference between detecting a change and proving it. Desktop used equal-width panels for the long report and a short file list, leaving the files column mostly empty. On the phone the first witness appeared after two full editors. Rule IDs and validator diagnostics were visible, but copying a witness required extracting it from the report. Browser-native upload buttons omitted size and format guidance, and editing offered no formatting or line numbers. The theme and guide controls were keyboard accessible. The two-column desktop comparison and native text input are worth preserving. [Desktop baseline](../codex-evidence/screenshots/v02/before-1440.png) · [Phone baseline](../codex-evidence/screenshots/v02/before-390.png)

## Design decisions

Use a static product introduction at the root with an embedded synthetic payment comparison run in the existing worker. Give developers a direct workspace route, link the guide both ways, and keep navigation useful offline. Put the versioned baseline, candidate and directional outcome together in the demo. Present findings as selectable proofs, with actual root validation outcomes, relevant constraints and export controls. Keep disclosure controls for generated files. Use native textareas with a scroll-synchronized line gutter, bounded uploads and explicit format, copy and clear actions. Use local system fonts, a solid ink surface and a high-contrast green action color.

The requested UI/UX Pro Max, Taste, Anti-Slop, Ponytail and Playwright skills were absent from the host catalog and local skill directories. Product Design audit instructions and all six PayloadProof skills were available. Playwright itself is installed and used for real browser execution. This audit is an engineering review of observed screens, without external user testing.
