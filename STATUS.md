# Release candidate v0.1.0-rc.1

**Private publication verified.** GitHub returned source commit `fe3f0c4963380029edc693538abd49b475b9ad64` for master after the first push. Only the sanitized branch was pushed. [Private repository](https://github.com/Abhitechdev/PayloadProof) · [History audit](codex-evidence/history-sanitization.md)

**Local verification on 2026-12-02.** A fresh export of that revision passed frozen offline installation, production build, lint, all workspace type checks, 38 core tests, eight generated module pairs, 288 validator comparisons, and 14 Chromium tests. CLI/Action exits 0/1/2/3 passed for both development and packaged entry points. A clean-prefix offline install reproduced the breaking response. The registry audit reported zero advisories. [Test evidence](codex-evidence/04-test.md) · [Current archive checksum](codex-evidence/07-ship.md)

**Benchmark.** 250/250 classifications matched, including 50/50 holdout cases. Each of 100 expected breaks had a witness and 168/168 emitted witnesses replayed. These counts cover the frozen corpus. [Methodology](docs/benchmark-methodology.md)

**Hosted verification authorized.** On December 2 the owner verified a zero Actions spending budget and blocked paid overage. Repository Actions was enabled for the standard Ubuntu workflow. Public deployment to the verified Vercel Hobby scope follows a passing hosted run. Production screenshots, canonical URLs and submission links will record the deployed site.
