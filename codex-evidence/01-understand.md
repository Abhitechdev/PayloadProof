# Understand evidence

## Objective

Establish the MVP problem and bounded differentiator before implementation.

## Verified context

- The product goal and target users come from the supplied project master instruction.
- The core workflow is an offline comparison of trusted JSON Schema baseline and candidate contracts.

## Problem scenarios

1. A payment webhook expands `status` with `refunded`; an old consumer accepts only `paid` and fails at runtime.
2. A service tightens an optional request field to required, breaking independent callers that omit it.
3. A mobile client expects an integer amount while an API changes output to a string.

These are synthetic examples for testing, not claims about a specific production incident.

## Research limitation

Competition pages, competitor documentation, package-name and public repository availability were not accessed in this initial local pass. No current competition requirements are asserted here. External research will be performed and cited before release preparation.

## Follow-up research

On 2026-12-01, the official GeeksforGeeks page was accessible and describes an invite-only build program for working technology professionals, a live build, and submission-linked certification. The linked Google form was not accessible through the available browser tool, so no form-specific requirement is claimed.

## Scope decision

Prioritize a bounded, verifiable JSON Schema subset over broad unsupported API-format claims. OpenAPI support is deferred until its supported extraction path is tested.
