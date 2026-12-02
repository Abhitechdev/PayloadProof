# Reproduce the webhook proof
Build the workspace and preview the production site as described in README. Analyze the two preloaded webhook contracts in Response / webhook mode. Inspect /amount and /status. The status proof is a complete JSON object with an amount accepted by the new contract and a refunded status rejected by the old contract. Expand the generated validator, download the report and use its proof as a regression fixture.

Copy the baseline into the candidate editor and analyze again to see a pass. With the application shell installed, switch the browser offline and reload. Compare again and download the validator. For a terminal example, compare fixtures/baseline.json with fixtures/candidate.json, then fixtures/compatible.json. Run node scripts/integration.mjs to check all four local Action exits.

For a three-minute walkthrough, spend the first minute on the two inputs and verified findings. Spend the second on contract.ts, validator.ts, migration.txt and regression.json. Use the last minute for the installed CLI, the locally exercised Action and an offline reload. The public hosted Action run awaits publication.
