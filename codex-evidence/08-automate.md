# Automate
.github/workflows/ci.yml configures read-only checks on pushes and pull requests. It builds before validating consumers of the core, runs tests, bundles the Action and invokes the local Action against compatible and deliberately breaking fixtures. Playwright tests run against a loopback production preview. Local executions verify these components. Hosted workflow execution awaits a repository push.

The workflow also exercises all four exit codes using the real packaged launchers. On Windows the packaged launcher terminated a controlled sleeping Node child after 10.1 seconds with exit 3. An invalid Action direction returned exit 2 with a fixed diagnostic. The first hosted run and public deployment checks remain pending.
