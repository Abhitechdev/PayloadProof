# Ship

The runnable local release is `release/payloadproof-cli-0.1.0-rc.1.tgz`. The web release is `apps/web/dist`. Both were built from source commit `11843b2`. The local archive includes the executable launcher, standalone command, package metadata, license and third-party notices.

The final `npm pack ./release/cli --dry-run --json` reported five entries and 696,878 unpacked bytes. The pre-commit check found no targeted credential patterns or sensitive filenames across 107 tracked and proposed files. All relative Markdown links resolved.

The workspace archive and the archive from the clean export had the same SHA-256 digest.

```text
765910411fbd34b2263075b21de5b46c97e58e744b0ae5c7aeb01bbb786bec30
```

A fresh offline install reported version `0.1.0-rc.1`. Running the installed binary against the enum-expansion example returned exit 1 and the witness `"refunded"`. The [test record](04-test.md) contains the commands. The Git repository has local commits. The dated entry below records the subsequent private publication.

## Private GitHub publication, 2026-12-02

The authenticated CLI and connector identified Abhitechdev. The repository was created private and received only the sanitized master branch. GitHub independently returned `fe3f0c4963380029edc693538abd49b475b9ad64` as its head. The untouched backup bundle is local. [Private repository](https://github.com/Abhitechdev/PayloadProof) · [Published source](https://github.com/Abhitechdev/PayloadProof/commit/fe3f0c4963380029edc693538abd49b475b9ad64) · [History audit](history-sanitization.md)

The rebuilt five-file CLI archive for this revision includes the restored license text. SHA-256 is `3ebda1b2024353b2565996d5f4df17ca4583c714fe4bdf1542cdc6b33b591adb`. This supersedes the earlier local artifact above. An independent prefix installed it offline and reproduced the verified break. Vercel returned the Hobby plan for the selected team. Hobby is intended for personal, non-commercial use. After hosted CI passed, the static site was deployed to Vercel Hobby. The final release report identifies the source revision and deployment. [Release verification](release-verification.md) [Vercel plan](https://vercel.com/docs/plans/hobby)
