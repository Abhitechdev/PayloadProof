# PayloadProof
Don't guess compatibility. Prove it.

Compare a trusted JSON Schema and a proposed change locally. For webhooks and responses, PayloadProof looks for a complete candidate output that the existing consumer rejects. For requests it checks the reverse direction. Open a finding to read the validator error and use its JSON witness as a regression fixture.

[Open PayloadProof](https://payloadproof.vercel.app/) Â· [Usage guide](https://payloadproof.vercel.app/guide/) Â· [Release verification](codex-evidence/release-verification.md)

![Schema comparison with complete payment webhook proofs](codex-evidence/screenshots/production-1440.png)

## Run locally
Use Node 24 or newer and pnpm 11.25.0. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm --filter @payloadproof/web exec vite preview
```

Load the preview once online to install its application shell. The workspace supports file upload, payload validation, schema comparison, artifact downloads and offline reload. Data stays in browser memory. The CLI also extracts selected inline JSON bodies from OpenAPI documents.

```sh
node packages/cli/dist/index.js compare fixtures/baseline.json fixtures/candidate.json --direction response --json
pnpm run pack
npm pack ./release/cli --pack-destination release
```

The example returns exit code 1 and the witness `"refunded"`. Install the locally built archive with `npm install ./release/payloadproof-cli-0.1.0.tgz`.

## Evidence
The frozen corpus has 250 labeled cases. The engine detected 100/100 expected breaks and separate AJV validators confirmed 168/168 emitted witnesses. The public release is v0.1.0. See the [benchmark methodology](docs/benchmark-methodology.md), [supported subset](docs/supported-schema-subset.md), [CLI](docs/cli.md), [Action](docs/github-action.md), [release status](STATUS.md) and [Codex evidence](codex-evidence/README.md). Licensed under Apache-2.0.

## Reproduce a regression

In the browser, analyze the preloaded payment contracts and open **regression.json**. Each case includes a complete payload and its expected result under both contracts. Download **migration.txt** to carry the affected paths into a review. With raw examples, select **Compare payload samples** to see the observed shapes. Use explicit contracts to establish compatibility. [Three-minute demo](docs/demo-script.md)

Open **OpenAPI body comparison** to select inline JSON bodies from JSON or YAML documents, or use **Load webhook demo** to restore the example. **Usage guide** opens the cached documentation. The source, issue tracker and lifecycle evidence are public. [Release status](STATUS.md)
