# Evaluate PayloadProof in five minutes

| Time | Try it | What to inspect |
|---|---|---|
| 0–1 min | Open the [single-field payment example](https://payloadproof.vercel.app/workspace/?demo=payment&direction=response), choose **Analyze contracts** and select the breaking finding at `/status`. | The synthetic payment webhook adds `refunded`. Inspect the complete response accepted by the candidate and rejected by the baseline. |
| 1–2 min | Expand **regression.json**, **contract.ts** and **validator.ts**. Download each. | The regression file includes both schemas, complete payloads and expected outcomes. The TypeScript type and Zod validator target the candidate contract. |
| 2–3 min | Paste `{"type":"number"}` on the left and `{"type":"integer"}` on the right. Compare in each direction. | A response limited to integers fits the baseline. In request mode, a fractional number accepted by the baseline is rejected by the candidate. |
| 3–4 min | Select **OpenAPI body comparison**, upload the two inventory files below and select POST, /inventory, response 200. | A fractional quantity in the new response reproduces the break. |
| 4–5 min | In schema comparison, compare a string baseline with `{"type":"string","pattern":"^[A-Z]{3}$"}`. Then reload offline after installing the shell. | The pattern is outside the supported subset. Confirm incomplete analysis and try a second comparison offline. |

Save the two raw YAML files separately before uploading them. [Inventory baseline](https://raw.githubusercontent.com/Abhitechdev/PayloadProof/v0.2.0/fixtures/evaluation/baseline.yaml) · [Inventory candidate](https://raw.githubusercontent.com/Abhitechdev/PayloadProof/v0.2.0/fixtures/evaluation/candidate.yaml)

## Terminal and pull-request checks

After the root installation and build, run these commands from the repository root. The first two comparisons should exit 1. The two generation commands write the source to stdout.

```sh
node packages/cli/dist/index.js compare fixtures/baseline.json fixtures/candidate.json --direction response --json
node packages/cli/dist/index.js openapi fixtures/evaluation/baseline.yaml fixtures/evaluation/candidate.yaml --path /inventory --method post --role response --status 200 --json
node packages/cli/dist/index.js generate typescript fixtures/baseline.json
node packages/cli/dist/index.js generate zod fixtures/baseline.json
```

The repository workflow checks out this repository, installs and builds the workspace, and runs `node scripts/package.mjs`. The following step then checks a compatible candidate. Change the candidate to `fixtures/candidate.json` to see a verified breaking change fail the step.

```yaml
- uses: ./packages/github-action
  with:
    baseline: fixtures/baseline.json
    candidate: fixtures/compatible.json
    direction: response
```

Five synthetic scenarios were specified for external evaluation after the frozen benchmark. Their labels derive from the contract rules in the walkthrough. Keep their results separate from the published benchmark and family holdout. [Evaluation cases](../fixtures/evaluation/scenarios.json) · [Frozen benchmark methodology](benchmark-methodology.md)
