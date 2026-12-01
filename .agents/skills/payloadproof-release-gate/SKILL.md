---
name: payloadproof-release-gate
description: Evaluate evidence for a PayloadProof release candidate.
---

Tie checks to a specific revision. Freeze expected labels before evaluation. Keep holdout metrics separate. Verify each witness against both root contracts. Count missed proofs independently from invalid proofs. Require clean installation, compiler and generator parity, browser/offline tests, CLI and Action exit checks. Mark each unexecuted gate pending and withhold release designation while a critical gate is open.
