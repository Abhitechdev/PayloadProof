# Private publication audit, 2026-12-02

The original tree was clean at `09564d6`, following the tested source commit `8c452ad`. Before changing history, Git created a complete local bundle outside the repository. Its directory ACL disables inheritance and grants access to the owner's Windows account. The bundle passed `git bundle verify`. Its SHA-256 is `72f109cf61148dcce20ec635cd3eddf62f4e5d46876aeae18a941ddd3d7b0172`. The backup is excluded from publication.

The only historical source change replaces a personal browser executable path in a retired Playwright configuration with an environment-variable lookup. The owner authorized this redaction. Each author, committer, timestamp, commit message and parent sequence was preserved. The branch still contained ten commits and the tip tree object was identical immediately after sanitization. Current evidence references were then updated in a new commit. The superseded IDs below identify the local backup history.

| Original | Sanitized |
|---|---|
| f36bfde | f36bfde |
| 6d415aa | 38a4d82 |
| 2b18d58 | 6691d86 |
| 6dbd6a4 | c2d2632 |
| d25a5fe | 1a4eda5 |
| 268b1c6 | 1a86fd6 |
| 02970ea | 8273507 |
| af42144 | 5315a81 |
| 8c452ad | 11843b2 |
| 09564d6 | ce4f7e9 |

All ten branch snapshots were enumerated with Git plumbing. Content checks covered all 190 unique text blobs and filenames. The scan looked for common token/key formats, credentials in URLs, assignment patterns, addresses, personal absolute paths and confidentiality markers. Before the rewrite one historical blob matched the path check. Afterward it was unreachable from master, and the repeated scan returned zero matches. All 15 unique PNGs were inspected as screenshots of synthetic contract examples. The ten historical commit messages were reviewed separately. Author email in Git metadata is intentional.

The private repository was created after the CLI and connector both identified the owner as Abhitechdev. Actions were disabled and that setting was read back before the first push, per the owner's billing hold. Only the sanitized branch is approved for upload.
