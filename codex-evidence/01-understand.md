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

## Release audit against the master instruction

The initial Understand entry covered three synthetic failure scenarios. The release audit added the requested research records for eleven tools, eight intended roles, integration failure scenarios and public name lookups. These are desk research and engineering hypotheses. [Competitors](../docs/research/competitors.md) · [Personas](../docs/research/user-personas.md) · [Problem validation](../docs/research/problem-validation.md) · [Name checks](../docs/research/name-availability.md)

The official challenge page describes an invite-only program for working technology professionals. The supplied submission form could not be opened by the browsing tool during the release audit. Eligibility, attendance and personal fields remain with the entrant. [Challenge page](https://www.geeksforgeeks.org/build-with-codex) · [Supplied form](https://docs.google.com/forms/d/e/1FAIpQLScmhNGybHj5MBDIqfYy_u_bZWBR7xec9_VbiInaSVbRYESVjg/viewform)

## Public release follow-up

The official form returned HTTP 200 and exposed seven required fields. The brief requires an individual new project in the workshop window, eight lifecycle stages, public history, source, AGENTS.md, tests, evidence and a live or runnable build. The field-by-field submission draft leaves personal attestations to the entrant. [Submission draft](../SUBMISSION.md)
