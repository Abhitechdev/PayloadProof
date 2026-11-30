# PayloadProof MVP specification

PayloadProof compares local JSON Schemas for request or response/webhook compatibility. P0 supports `type`, object `properties`, `required`, `additionalProperties`, `enum`, nullable type unions, `items`, and numeric/string/array bounds. Remote refs, compositions, patterns, schema-valued `additionalProperties`, and recursive refs are incomplete and fail closed.

Request direction: old accepts and new rejects is breaking. Response direction: new accepts and old rejects is breaking. Witnesses are generated for primitive type, enum, required-property, added-property, and numeric-bound cases then verified with AJV.
