# Ship

The runnable local release is `release/payloadproof-cli-0.1.0-rc.1.tgz`. The web release is `apps/web/dist`. Both were built from source commit `8c452ad`. The local archive includes the executable launcher, standalone command, package metadata, license and third-party notices.

The final `npm pack ./release/cli --dry-run --json` reported five entries and 696,878 unpacked bytes. The pre-commit check found no targeted credential patterns or sensitive filenames across 107 tracked and proposed files. All relative Markdown links resolved.

The workspace archive and the archive from the clean export had the same SHA-256 digest.

```text
765910411fbd34b2263075b21de5b46c97e58e744b0ae5c7aeb01bbb786bec30
```

A fresh offline install reported version `0.1.0-rc.1`. Running the installed binary against the enum-expansion example returned exit 1 and the witness `"refunded"`. The [test record](04-test.md) contains the commands. The Git repository has local commits. GitHub publication, hosted verification, public deployment and npm publication are pending owner decisions.
