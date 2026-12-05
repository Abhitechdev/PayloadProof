# Automate
.github/workflows/ci.yml configures read-only checks on pushes and pull requests. It builds before validating consumers of the core, runs tests, bundles the Action and invokes the local Action against compatible and deliberately breaking fixtures. Playwright tests run against a loopback production preview. Local executions verify these components. See the dated hosted run status below.

The workflow also exercises all four exit codes using the real packaged launchers. On Windows the packaged launcher terminated a controlled sleeping Node child after 10.1 seconds with exit 3. An invalid Action direction returned exit 2 with a fixed diagnostic. These checks preceded the hosted run.

## Hosted run status, 2026-12-02

The private repository has a 15-minute Ubuntu workflow with push, pull-request and manual triggers. It includes the frozen benchmark, explicit holdout evaluation, packaged CLI installation, direct exit-code assertions and actual local-Action steps with compatible, breaking, invalid and unsupported inputs. The account's CLI token could not read billing usage. At the owner's request the repository Actions setting was set to disabled before pushing. The API returned zero workflow runs after the push. After the owner confirmed a zero spending budget and authorized the included allowance, hosted execution resumed. The first run found two failures. Both fixes passed on Ubuntu, and the public site subsequently passed its release checks. [Run history and results](release-verification.md)

## Public standard runner matrix

The public workflow uses read-only permissions, Node 24 actions and six standard hosted images. Each job installs the frozen lockfile, verifies the runtime architecture, builds and checks types, tests generator parity and both CLI/Action launchers, runs both benchmark splits, and installs the packed CLI offline. Linux x64 also exercises Chromium, Firefox and WebKit. A first matrix run exposed an incorrect Windows npm local-prefix launcher path; the fix uses the installed node_modules/.bin shim. [First matrix](https://github.com/Abhitechdev/PayloadProof/actions/runs/46901308681) · [Corrected matrix](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274506915) · [Stable verification](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878)

## v0.2.0 regression coverage

The existing matrix now exercises the new routes, directional landing demo and file-read regression. [Corrected feature CI](https://github.com/Abhitechdev/PayloadProof/actions/runs/47488293233)
