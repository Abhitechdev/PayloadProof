---
name: payloadproof-contract-engineering
description: Implement or review PayloadProof's bounded JSON Schema compatibility engine and verified witnesses.
---

# PayloadProof contract engineering

Maintain explicit directionality: requests require old-valid values to remain new-valid; responses/webhooks require new-valid values to remain old-valid. Only mark a finding breaking if the emitted witness is independently validated by both schemas. Mark unsupported constructs incomplete and never use an unverified witness as proof. Keep scope bounded to the documented subset and preserve deterministic output ordering.
