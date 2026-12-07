# Website interaction inventory

Rows identify a control by page, region and accessible label. Repeated controls with the same label and behavior within a region share one row. Workspace rows include generated results, both comparison directions and all four input modes. The file links and issue templates were checked on GitHub on 2026-12-06.

The browser checks exercise navigation, keyboard controls, direction selection, copy and download. A Chromium walkthrough additionally exercised upload, edit, format, copy and clear in every input mode. Local link verification checks HTTP responses and fragment IDs. The two GitHub issue forms redirect anonymous visitors to sign in.

## /

| Region | Label | Expected action | Destination or handler | Observed result |
|---|---|---|---|---|
| Header | PayloadProof home | Open destination | `/` | Resolved locally |
| Header | Home | Open destination | `/` | Resolved locally |
| Header | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Header | Features | Open destination | `/#features` | Resolved locally |
| Header | Use cases | Open destination | `/#use-cases` | Resolved locally |
| Header | Documentation | Open destination | `/guide/` | Resolved locally |
| Header | Developer | Expand or collapse | `Native details disclosure` | Exercised |
| Header | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Header | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Header | Benchmarks | Open destination | `/#benchmarks` | Resolved locally |
| Header | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Header | Issues | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues` | HTTP 200 |
| Header | GitHub | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Header | Open workspace | Open destination | `/workspace/` | Resolved locally |
| Header | Dark theme | Dark theme | `documentElement.dataset.theme` | Exercised |
| Header | Menu | Open or dismiss mobile navigation | `setMenu` | Exercised |
| Content | Open workspace | Open destination | `/workspace/` | Resolved locally |
| Content | View on GitHub | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Content | See how it works | Open destination | `/#how-it-works` | Resolved locally |
| Content | Response | Response | `Recompute payment direction` | Exercised |
| Content | Request | Request | `Recompute payment direction` | Exercised |
| Content | Inspect in workspace | Open destination | `/workspace/?demo=payment&direction=response` | Resolved locally |
| Content | v0.2.0 verification ↗ | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/v0.2.0/codex-evidence/v0.2.0-verification.md` | HTTP 200 |
| Content | Methodology ↗ | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/benchmark-methodology.md` | HTTP 200 |
| Content | Release CI ↗ | Open destination | `https://github.com/Abhitechdev/PayloadProof/actions/runs/47489142632` | HTTP 200 |
| how-it-works | Try the demo → | Open destination | `/workspace/?demo=payment` | Resolved locally |
| features | Comparison guide → | Open destination | `/guide/#schema-comparison` | Resolved locally |
| features | Proofs and artifacts → | Open destination | `/guide/#verified-proofs` | Resolved locally |
| features | Offline usage → | Open destination | `/guide/#offline` | Resolved locally |
| use-cases | Inspect payment demo → | Open destination | `/workspace/?demo=payment&direction=response` | Resolved locally |
| use-cases | Choose a direction → | Open destination | `/guide/#direction` | Resolved locally |
| use-cases | Generate client artifacts → | Open destination | `/guide/#typescript` | Resolved locally |
| use-cases | Configure CI → | Open destination | `/guide/#github-action` | Resolved locally |
| direction | Response / Webhook | Response / Webhook | `Recompute payment direction` | Exercised |
| direction | Request | Request | `Recompute payment direction` | Exercised |
| direction | Inspect selected direction in workspace → | Open destination | `/workspace/?demo=payment&direction=response` | Resolved locally |
| cli | Download release | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases/tag/v0.2.0` | HTTP 200 |
| cli | Read CLI documentation | Open destination | `/guide/#cli` | Resolved locally |
| cli | Read GitHub Action documentation | Open destination | `/guide/#github-action` | Resolved locally |
| cli | CLI | CLI | `Select integration panel` | Exercised |
| cli | GitHub Action | GitHub Action | `Select integration panel` | Exercised |
| cli | Copy command | Copy displayed code | `copyText(#command)` | Exercised |
| cli | Copy workflow | Copy displayed code | `copyText(#workflow)` | Exercised |
| Content | Privacy | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/privacy.md` | HTTP 200 |
| Content | Security | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/SECURITY.md` | HTTP 200 |
| Content | Inspect the release CI → | Open destination | `https://github.com/Abhitechdev/PayloadProof/actions/runs/47489142632` | HTTP 200 |
| benchmarks | Methodology | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/benchmark-methodology.md` | HTTP 200 |
| benchmarks | Full release evidence | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/v0.2.0/codex-evidence/v0.2.0-verification.md` | HTTP 200 |
| faq | What is PayloadProof? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Is PayloadProof free? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Does it require API keys? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Are my JSON payloads uploaded? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Can I use it offline? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | What is a verified breakage proof? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | What is the difference between request and response compatibility? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Does PayloadProof support all OpenAPI features? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | How do I install the CLI? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Copy the install command | Open destination | `/guide/#cli` | Resolved locally |
| faq | How do I integrate GitHub Actions? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | See the workflow | Open destination | `/guide/#github-action` | Resolved locally |
| faq | Which operating systems are supported? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | Where can I report bugs? | Expand or collapse | `Native details disclosure` | Exercised |
| faq | GitHub issue tracker | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues` | HTTP 200 |
| Content | View source on GitHub | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Footer | PayloadProof | Open destination | `/` | Resolved locally |
| Footer | Home | Open destination | `/` | Resolved locally |
| Footer | Workspace | Open destination | `/workspace/` | Resolved locally |
| Footer | Features | Open destination | `/#features` | Resolved locally |
| Footer | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Footer | Documentation | Open destination | `/guide/` | Resolved locally |
| Footer | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Footer | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Footer | Supported schemas | Open destination | `/guide/#supported-schemas` | Resolved locally |
| Footer | GitHub repository | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Footer | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Footer | Report a bug | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=bug.md` | HTTP 200; GitHub sign-in |
| Footer | Request a feature | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=feature.md` | HTTP 200; GitHub sign-in |
| Footer | Contributing | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/CONTRIBUTING.md` | HTTP 200 |
| Footer | Benchmark methodology | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/benchmark-methodology.md` | HTTP 200 |
| Footer | Security | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/SECURITY.md` | HTTP 200 |
| Footer | Privacy | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/privacy.md` | HTTP 200 |
| Footer | Apache-2.0 license | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/LICENSE` | HTTP 200 |
| Footer | Codex evidence | Open destination | `https://github.com/Abhitechdev/PayloadProof/tree/master/codex-evidence` | HTTP 200 |
| Footer | Third-party notices | Open destination | `/guide/#licenses` | Resolved locally |

## /guide/

| Region | Label | Expected action | Destination or handler | Observed result |
|---|---|---|---|---|
| Header | PayloadProof home | Open destination | `/` | Resolved locally |
| Header | Home | Open destination | `/` | Resolved locally |
| Header | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Header | Features | Open destination | `/#features` | Resolved locally |
| Header | Use cases | Open destination | `/#use-cases` | Resolved locally |
| Header | Documentation | Open destination | `/guide/` | Resolved locally |
| Header | Developer | Expand or collapse | `Native details disclosure` | Exercised |
| Header | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Header | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Header | Benchmarks | Open destination | `/#benchmarks` | Resolved locally |
| Header | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Header | Issues | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues` | HTTP 200 |
| Header | GitHub | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Header | Open workspace | Open destination | `/workspace/` | Resolved locally |
| Header | Dark theme | Dark theme | `documentElement.dataset.theme` | Exercised |
| Header | Menu | Open or dismiss mobile navigation | `setMenu` | Exercised |
| Content | On this page | On this page | `Guide contents disclosure` | Exercised |
| Content | Getting started | Open destination | `/guide/#getting-started` | Resolved locally |
| Content | Schema comparison | Open destination | `/guide/#schema-comparison` | Resolved locally |
| Content | Request versus response | Open destination | `/guide/#direction` | Resolved locally |
| Content | Payload validation | Open destination | `/guide/#payload-validation` | Resolved locally |
| Content | OpenAPI support | Open destination | `/guide/#openapi` | Resolved locally |
| Content | Verified proofs | Open destination | `/guide/#verified-proofs` | Resolved locally |
| Content | TypeScript generation | Open destination | `/guide/#typescript` | Resolved locally |
| Content | Zod generation | Open destination | `/guide/#zod` | Resolved locally |
| Content | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Content | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Content | Offline usage | Open destination | `/guide/#offline` | Resolved locally |
| Content | Supported schema subset | Open destination | `/guide/#supported-schemas` | Resolved locally |
| Content | Troubleshooting | Open destination | `/guide/#troubleshooting` | Resolved locally |
| Content | Contract workspace → | Open destination | `/workspace/` | Resolved locally |
| getting-started | Open the payment example → | Open destination | `/workspace/?demo=payment&direction=response` | Resolved locally |
| direction | Try both directions → | Open destination | `/#direction` | Resolved locally |
| typescript | Copy TypeScript command | Copy displayed code | `copyText(#gen-ts)` | Exercised |
| zod | Copy Zod command | Copy displayed code | `copyText(#gen-zod)` | Exercised |
| cli | Copy CLI commands | Copy displayed code | `copyText(#guide-cli)` | Exercised |
| github-action | Copy workflow | Copy displayed code | `copyText(#guide-action)` | Exercised |
| supported-schemas | Read the exact limits → | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/supported-schema-subset.md` | HTTP 200 |
| troubleshooting | Report a reproducible issue → | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues` | HTTP 200 |
| licenses | Icon license | Open destination | `/icon-license.txt` | Resolved locally |
| licenses | Application licenses | Open destination | `/web-notices.txt` | Resolved locally |
| licenses | Analysis worker licenses | Open destination | `/worker-notices.txt` | Resolved locally |
| Footer | PayloadProof | Open destination | `/` | Resolved locally |
| Footer | Home | Open destination | `/` | Resolved locally |
| Footer | Workspace | Open destination | `/workspace/` | Resolved locally |
| Footer | Features | Open destination | `/#features` | Resolved locally |
| Footer | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Footer | Documentation | Open destination | `/guide/` | Resolved locally |
| Footer | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Footer | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Footer | Supported schemas | Open destination | `/guide/#supported-schemas` | Resolved locally |
| Footer | GitHub repository | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Footer | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Footer | Report a bug | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=bug.md` | HTTP 200; GitHub sign-in |
| Footer | Request a feature | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=feature.md` | HTTP 200; GitHub sign-in |
| Footer | Contributing | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/CONTRIBUTING.md` | HTTP 200 |
| Footer | Benchmark methodology | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/benchmark-methodology.md` | HTTP 200 |
| Footer | Security | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/SECURITY.md` | HTTP 200 |
| Footer | Privacy | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/privacy.md` | HTTP 200 |
| Footer | Apache-2.0 license | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/LICENSE` | HTTP 200 |
| Footer | Codex evidence | Open destination | `https://github.com/Abhitechdev/PayloadProof/tree/master/codex-evidence` | HTTP 200 |
| Footer | Third-party notices | Open destination | `/guide/#licenses` | Resolved locally |

## /workspace/

| Region | Label | Expected action | Destination or handler | Observed result |
|---|---|---|---|---|
| Header | PayloadProof home | Open destination | `/` | Resolved locally |
| Header | Home | Open destination | `/` | Resolved locally |
| Header | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Header | Features | Open destination | `/#features` | Resolved locally |
| Header | Use cases | Open destination | `/#use-cases` | Resolved locally |
| Header | Documentation | Open destination | `/guide/` | Resolved locally |
| Header | Developer | Expand or collapse | `Native details disclosure` | Exercised |
| Header | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Header | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Header | Benchmarks | Open destination | `/#benchmarks` | Resolved locally |
| Header | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Header | Issues | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues` | HTTP 200 |
| Header | GitHub | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Header | Open workspace | Open destination | `/workspace/` | Resolved locally |
| Header | Dark theme | Dark theme | `documentElement.dataset.theme` | Exercised |
| Header | Menu | Open or dismiss mobile navigation | `setMenu` | Exercised |
| Content | Input mode | Select comparison setting | `Workspace state` | Exercised |
| Content | Compatibility direction | Select comparison setting | `Workspace state` | Exercised |
| Content | Analyze contracts | Analyze contracts | `Run selected workspace operation` | Exercised |
| Content | Load webhook demo | Load webhook demo | `Restore sample contracts` | Exercised |
| Content | Upload Trusted baseline | Read local file | `Bounded File.text()` | Exercised |
| Content | Trusted baseline | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Format JSON in Trusted baseline | Format JSON in Trusted baseline | `Bounded JSON formatter` | Exercised |
| Content | Copy Trusted baseline | Copy Trusted baseline | `Clipboard export` | Exercised |
| Content | Clear Trusted baseline | Clear Trusted baseline | `Clear editor` | Exercised |
| Content | Upload Candidate contract | Read local file | `Bounded File.text()` | Exercised |
| Content | Candidate contract | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Format JSON in Candidate contract | Format JSON in Candidate contract | `Bounded JSON formatter` | Exercised |
| Content | Copy Candidate contract | Copy Candidate contract | `Clipboard export` | Exercised |
| Content | Clear Candidate contract | Clear Candidate contract | `Clear editor` | Exercised |
| Footer | PayloadProof | Open destination | `/` | Resolved locally |
| Footer | Home | Open destination | `/` | Resolved locally |
| Footer | Workspace | Open destination | `/workspace/` | Resolved locally |
| Footer | Features | Open destination | `/#features` | Resolved locally |
| Footer | How it works | Open destination | `/#how-it-works` | Resolved locally |
| Footer | Documentation | Open destination | `/guide/` | Resolved locally |
| Footer | CLI | Open destination | `/guide/#cli` | Resolved locally |
| Footer | GitHub Action | Open destination | `/guide/#github-action` | Resolved locally |
| Footer | Supported schemas | Open destination | `/guide/#supported-schemas` | Resolved locally |
| Footer | GitHub repository | Open destination | `https://github.com/Abhitechdev/PayloadProof` | HTTP 200 |
| Footer | Releases | Open destination | `https://github.com/Abhitechdev/PayloadProof/releases` | HTTP 200 |
| Footer | Report a bug | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=bug.md` | HTTP 200; GitHub sign-in |
| Footer | Request a feature | Open destination | `https://github.com/Abhitechdev/PayloadProof/issues/new?template=feature.md` | HTTP 200; GitHub sign-in |
| Footer | Contributing | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/CONTRIBUTING.md` | HTTP 200 |
| Footer | Benchmark methodology | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/benchmark-methodology.md` | HTTP 200 |
| Footer | Security | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/SECURITY.md` | HTTP 200 |
| Footer | Privacy | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/docs/privacy.md` | HTTP 200 |
| Footer | Apache-2.0 license | Open destination | `https://github.com/Abhitechdev/PayloadProof/blob/master/LICENSE` | HTTP 200 |
| Footer | Codex evidence | Open destination | `https://github.com/Abhitechdev/PayloadProof/tree/master/codex-evidence` | HTTP 200 |
| Footer | Third-party notices | Open destination | `/guide/#licenses` | Resolved locally |
| Content | View analysis results ↓ | Open destination | `/workspace/#results` | Resolved locally |
| results | BREAKING/amountPP-TYPE | BREAKING/amountPP-TYPE | `Select engine finding` | Exercised |
| results | BREAKING/statusPP-ENUM | BREAKING/statusPP-ENUM | `Select engine finding` | Exercised |
| results | Inspect baseline and candidate constraints | Expand or collapse | `Native details disclosure` | Exercised |
| results | Copy witness | Copy witness | `Clipboard export` | Exercised |
| results | Download fixture | Download fixture | `Local file download` | Exercised |
| results | contract.ts | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download contract.ts | Download contract.ts | `Local file download` | Exercised |
| results | Copy contract.ts | Copy contract.ts | `Clipboard export` | Exercised |
| results | validator.ts | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download validator.ts | Download validator.ts | `Local file download` | Exercised |
| results | Copy validator.ts | Copy validator.ts | `Clipboard export` | Exercised |
| results | report.json | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download report.json | Download report.json | `Local file download` | Exercised |
| results | Copy report.json | Copy report.json | `Clipboard export` | Exercised |
| results | regression.json | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download regression.json | Download regression.json | `Local file download` | Exercised |
| results | Copy regression.json | Copy regression.json | `Clipboard export` | Exercised |
| results | migration.txt | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download migration.txt | Download migration.txt | `Local file download` | Exercised |
| results | Copy migration.txt | Copy migration.txt | `Clipboard export` | Exercised |
| Content | Compare samples | Compare samples | `Run selected workspace operation` | Exercised |
| Content | Upload Baseline sample | Read local file | `Bounded File.text()` | Exercised |
| Content | Baseline sample | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Format JSON in Baseline sample | Format JSON in Baseline sample | `Bounded JSON formatter` | Exercised |
| Content | Copy Baseline sample | Copy Baseline sample | `Clipboard export` | Exercised |
| Content | Clear Baseline sample | Clear Baseline sample | `Clear editor` | Exercised |
| Content | Upload Candidate sample | Read local file | `Bounded File.text()` | Exercised |
| Content | Candidate sample | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Format JSON in Candidate sample | Format JSON in Candidate sample | `Bounded JSON formatter` | Exercised |
| Content | Copy Candidate sample | Copy Candidate sample | `Clipboard export` | Exercised |
| Content | Clear Candidate sample | Clear Candidate sample | `Clear editor` | Exercised |
| results | WARNING$PP-SAMPLES | WARNING$PP-SAMPLES | `Select engine finding` | Exercised |
| results | baseline.inferred.json | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download baseline.inferred.json | Download baseline.inferred.json | `Local file download` | Exercised |
| results | Copy baseline.inferred.json | Copy baseline.inferred.json | `Clipboard export` | Exercised |
| results | candidate.inferred.json | Expand or collapse | `Native details disclosure` | Exercised |
| results | Download candidate.inferred.json | Download candidate.inferred.json | `Local file download` | Exercised |
| results | Copy candidate.inferred.json | Copy candidate.inferred.json | `Clipboard export` | Exercised |
| Content | Validate payload | Validate payload | `Run selected workspace operation` | Exercised |
| Content | Upload Payload | Read local file | `Bounded File.text()` | Exercised |
| Content | Payload | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Format JSON in Payload | Format JSON in Payload | `Bounded JSON formatter` | Exercised |
| Content | Copy Payload | Copy Payload | `Clipboard export` | Exercised |
| Content | Clear Payload | Clear Payload | `Clear editor` | Exercised |
| results | BREAKING$PP-INVALID-PAYLOAD | BREAKING$PP-INVALID-PAYLOAD | `Select engine finding` | Exercised |
| Content | Body to compare | Select comparison setting | `Workspace state` | Exercised |
| Content | Operation path | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Method | Select comparison setting | `Workspace state` | Exercised |
| Content | Response status | Edit input | `Local editor or OpenAPI selection` | Exercised |
| Content | Webhook name | Edit input | `Local editor or OpenAPI selection` | Edited in webhook mode |
