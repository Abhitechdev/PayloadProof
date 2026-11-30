# Supported schema subset

Supported: primitive types, nullable type arrays, object properties and required lists, array items, string-only enums, and selected lower bounds. The engine rejects composition (`oneOf`, `anyOf`, `allOf`), `$ref`, conditionals, patterns, and `contains` as incomplete. This is intentionally a bounded MVP, not a claim of full JSON Schema or OpenAPI coverage.
