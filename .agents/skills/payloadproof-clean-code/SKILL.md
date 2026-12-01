---
name: payloadproof-clean-code
description: Review changes to PayloadProof core and its adapters.
---

Keep strict TypeScript and explicit, readable directional logic. Keep compatibility decisions in core and let adapters handle transport. Prefer existing dependencies, small named functions and direct data flow. Reject duplicated rules, unsafe casts that conceal invalid input, and abstractions without a second concrete use.
