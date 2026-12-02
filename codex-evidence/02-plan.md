# Plan evidence

The master prompt calls for three adapters over a deterministic core, explicit supported semantics and an independently labeled benchmark. The release uses strict TypeScript, a frozen pnpm lockfile, a Vite static browser build, Commander, AJV and generated Zod validators. Raw samples are observations. A contract break requires opposing validator outcomes on a complete root value.

| Design decision | Acceptance criterion | Implementation record |
|---|---|---|
| Direction and scope | Requiredness, enums, nullability, arrays, bounds, property policies and excluded constructs have explicit outcomes. | [Rules](../docs/compatibility-rules.md) · [Subset](../docs/supported-schema-subset.md) · [Decision record](../docs/architecture-decisions/001-direction-and-witnesses.md) |
| Input and execution boundaries | Bounded parsing, no remote schema resolution, deadlines and offline execution. | [Threat model](../docs/threat-model.md) · [Architecture](../docs/architecture.md) |
| Artifact generation | Emitted TS compiles and supported Zod outputs agree with authoritative validation. | [Test strategy](../docs/testing-strategy.md) |
| Release verification | Freeze labels first, report denominators, verify both launchers and install the archive independently of the workspace. | [Milestones](../TASKS.md) · [Test evidence](04-test.md) |

Lockfile versions were exercised by an offline frozen installation from an empty checkout. External shipping and hosted CI are separate milestones.
