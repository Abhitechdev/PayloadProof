# Security and privacy
Run PayloadProof locally with synthetic or trusted examples when sharing diagnostics. Files, browser memory, exported artifacts and local CLI reports can contain literal payloads. The Action writes only a status and count. Prefer a baseline from a trusted revision and read-only workflow permissions.

The JSON parser checks UTF-8 size, nesting, node count, duplicate decoded keys, protected property names, and numeric precision. The analyzer admits an explicit keyword subset before compiling validators. It limits witness sizes and work. Remote references and patterns return incomplete. YAML input is size limited and alias use is rejected. The browser performs analysis in a dedicated worker with a four-second deadline. The packaged CLI and Action use a child process with a ten-second deadline. Development entry points under dist/index.js run directly.

Report issues privately to the project maintainer using a synthetic fixture, version and observed result. Include neither real payloads nor credentials. The advisory audit is point-in-time evidence for the lockfile.

The website restricts scripts and workers to the same origin and blocks framing. Only the analysis worker receives permission for dynamic compilation because AJV builds validators locally. Its policy denies network connections and nested workers. Deployment header changes rotate the offline cache so installed clients receive new response policies after their old tabs close.

The public repository uses secret scanning, push protection, Dependabot security updates and CodeQL. Changes to master require a pull request and the six platform checks. Review dependency update proposals and verify upstream release commits before changing Action pins.

A clean-export release run checked offline use, browser request destinations, sensitive input after reload and packaged CLI/Action exits. The process deadline check terminated a sleeping child after 10.1 seconds. The release lockfile audit reported zero advisories on 2026-12-01. [Threat model](docs/threat-model.md) · [Verification scope](codex-evidence/04-test.md)
