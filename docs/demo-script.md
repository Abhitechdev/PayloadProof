# Reproduce the payment webhook proof in three minutes

Start on the [public homepage](https://payloadproof.vercel.app/). The example uses synthetic contracts and runs locally in the browser.

1. **Change the direction.** In **Response** mode the candidate adds `"refunded"` to the allowed values at `/status`. It can now emit `{"status":"refunded"}`, which the baseline consumer rejects. Select **Request**. The result becomes **Compatible request** because the candidate still accepts every request the baseline allowed. Switch back to **Response**.
2. **Download the evidence.** Choose **Inspect in workspace**, then **Analyze contracts**. Select the breaking finding at `/status` and choose **Download fixture**. Open `regression.json` and find the case with rule `PP-ENUM`. It contains the complete payload `{"status":"refunded"}` and the expected validation results `{"baseline":false,"candidate":true}`. Both contracts are in the file.
3. **Run it offline.** After the workspace has loaded and its service worker has activated, switch the browser offline and reload the same URL. Choose **Analyze contracts** again and inspect the same proof. Restore the network when finished.

For a second example, choose **Load webhook demo** and analyze again. This fixture also changes `amount` from integer to string. Its `/status` witness contains both fields. Reloading the original **Inspect in workspace** URL restores the single-field example.

## Terminal comparison

From a repository checkout with the release CLI installed locally, run the following commands. The first returns exit 1 and reports `PP-ENUM` at the root. The second returns exit 0 and prints `SAFE`. The terminal fixtures model the status string directly. [CLI archive](https://github.com/Abhitechdev/PayloadProof/releases/tag/v0.2.0)

```sh
./node_modules/.bin/payloadproof compare fixtures/baseline.json fixtures/candidate.json --direction response
./node_modules/.bin/payloadproof compare fixtures/baseline.json fixtures/compatible.json --direction response
```

The tagged CI run includes the packaged CLI and GitHub Action checks. The longer walkthrough covers OpenAPI and incomplete analysis. [Release CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/47489142632) · [Five-minute evaluation](evaluation-guide.md)
