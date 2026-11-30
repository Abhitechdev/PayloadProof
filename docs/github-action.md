# GitHub Action

Build the action package before consuming it locally or package it in a published action repository.

```yaml
- uses: your-org/payloadproof/packages/github-action@v0.1.0
  with:
    baseline: contracts/old.json
    candidate: contracts/new.json
    direction: response
```

The action defaults to failure for both breaking and incomplete analysis, and writes a JSON summary without uploading payload data.
