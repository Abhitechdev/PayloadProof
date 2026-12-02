# CLI

```text
payloadproof compare baseline.json candidate.json --direction response --json
payloadproof infer payload.json
payloadproof generate typescript schema.json --name Event
payloadproof generate zod schema.json --output event.ts
payloadproof openapi old-openapi.yaml new-openapi.yaml --path /charges --method post --role response
```

Exit codes: `0` pass, `1` breaking policy failure, `2` invalid input, `3` incomplete analysis.

Use `payloadproof validate schema.json payload.json --json` for authoritative payload validation. Generate writes a new file exclusively and returns an error for an existing output file. The local standalone package is prepared with `pnpm run pack`. For installation use the tarball described in README.

For an OpenAPI 3.1 delivery body use `payloadproof openapi old.yaml new.yaml --role webhook --webhook event --json`. The comparison uses response direction for the webhook's POST request body. For observational drift, `payloadproof samples before.json after.json --json` returns a warning and exit 3. `payloadproof infer first.json second.json` combines observations from up to 16 files, including all nested array elements, leaving observed object fields optional.
