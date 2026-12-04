# Verification strategy

After a frozen installation, build all adapters before testing. Core unit tests exercise the directional policy and 130 generated property trials. Keep those trials separate from the family-split benchmark. Freeze expected outcomes before engine corrections, retain failed baseline results, and replay witnesses against both contracts.

Compile generated source with TypeScript. Run generated Zod validators against the same JSON values as independent AJV validators. Exercise each CLI and Action exit using both development entry points and packaged launchers. Use a fresh prefix to install the CLI archive offline.

Serve the Vite production build on loopback for Chromium, Firefox and WebKit. Verify the service worker across offline reload and shell replacement. Exercise edits, file inputs, artifacts and keyboard access. Inspect screenshots at all seven required widths. Record exact counts and the tested revision in [test evidence](../codex-evidence/04-test.md).

Public release CI runs on Ubuntu, Windows and macOS on both x64 and ARM64. Ubuntu x64 runs the three browser engines; the full suite is separate from the public-origin checks. Independently labeled external examples run with `node scripts/evaluation.mjs`. [Release report](../codex-evidence/release-verification.md)
