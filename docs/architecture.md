# Architecture

`@payloadproof/core` is the only place that classifies compatibility or validates witnesses. `apps/web` imports it in-browser; `@payloadproof/cli` loads files then formats the same report; `@payloadproof/github-action` is a thin Actions wrapper. No backend, database, telemetry, or remote reference lookup is present.

Reports have `pass`, `fail`, or `incomplete` status. CI must treat `incomplete` as a failure by default.
