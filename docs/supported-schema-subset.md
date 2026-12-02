# Supported schema subset
The engine uses AJV's draft-07 validator with an allowlist. Accepted keywords are type, primitive enum, properties, required, boolean additionalProperties, a single items schema, inclusive numeric bounds, string and array length bounds, title and description. Unicode string lengths count code points. Unrecognized keywords, explicit dialect declarations, tuple items, references, patterns and composition produce INCOMPLETE. Draft-07 semantics apply only to this subset.

A structural inclusion check can establish compatibility. If it cannot, deterministic bounded search may find a verified break. Unresolved comparisons fail closed. Bounds include 256 schema nodes, 20 schema nesting levels, 64 elements per trial array and 4,096 expanded nodes per proof.

The CLI extracts an inline application/json request or response body from a selected OpenAPI 3.0 or 3.1 operation. OpenAPI 3.0 nullable types are normalized. This is a body comparison. Paths, status selection, authentication, headers, parameters and document-wide compatibility need separate review. Generators can refuse shapes that comparison supports. TypeScript describes shape, while Zod enforces supported runtime constraints.

OpenAPI 3.1 webhook extraction accepts a named POST delivery body. Custom document schema dialects, lossy YAML numeric tokens and malformed OpenAPI 3.0 child schemas produce explicit errors. The browser's sample mode keeps inferred shapes separate from proof-bearing contract comparisons. Matched and differing samples both leave contract compatibility unresolved.
