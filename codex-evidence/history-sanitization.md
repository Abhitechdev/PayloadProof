# Private publication audit, 2026-12-02

The original tree was clean at `09564d6`, following the tested source commit `8c452ad`. Before changing history, Git created a complete local bundle outside the repository. Its directory ACL disables inheritance and grants access to the owner's Windows account. The bundle passed `git bundle verify`. Its SHA-256 is `72f109cf61148dcce20ec635cd3eddf62f4e5d46876aeae18a941ddd3d7b0172`. The backup is excluded from publication.

The only historical source change replaces a personal browser executable path in a retired Playwright configuration with an environment-variable lookup. The owner authorized this redaction. Each author, committer, timestamp, commit message and parent sequence was preserved. The branch still contained ten commits and the tip tree object was identical immediately after sanitization. Current evidence references were then updated in a new commit. The superseded IDs below identify the local backup history.

| Original | After the first path cleanup | Current public commit |
|---|---|---|
| f36bfde | f36bfde | 52ae741 |
| 6d415aa | 38a4d82 | bf48f36 |
| 2b18d58 | 6691d86 | 84c7500 |
| 6dbd6a4 | c2d2632 | 8a94d1b |
| d25a5fe | 1a4eda5 | 7bb6740 |
| 268b1c6 | 1a86fd6 | 11760bb |
| 02970ea | 8273507 | 31211b1 |
| af42144 | 5315a81 | ffaaed6 |
| 8c452ad | 11843b2 | efe5428 |
| 09564d6 | ce4f7e9 | 490ce87 |

All ten branch snapshots were enumerated with Git plumbing. Content checks covered all 190 unique text blobs and filenames. The scan looked for common token/key formats, credentials in URLs, assignment patterns, addresses, personal absolute paths and confidentiality markers. Before the rewrite one historical blob matched the path check. Afterward it was unreachable from master, and the repeated scan returned zero matches. All 15 unique PNGs were inspected as screenshots of synthetic contract examples. The ten historical commit messages were reviewed separately. Author email in Git metadata is intentional.

The private repository was created after the CLI and connector both identified the owner as Abhitechdev. Actions were disabled and that setting was read back before the first push, per the owner's billing hold. Only the sanitized branch is approved for upload.

## Public replacement

The initial private repository retained access to superseded commit objects by SHA after a force-with-lease. One authenticated lookup confirmed the old author address was still present. The owner approved a private archive and an independent replacement. Repository 1480236089 remains private under its archive name. Public repository 1480826130 is independent and received only the sanitized branch.

Before rewriting, an owner-only local Git bundle outside the workspace passed verification (SHA-256 `22df788a538e3b24d867b5e204befdbcf1d310324c83dc9828f016698d29cf`). A GitHub-verified commit attributed to the owner confirmed the official noreply address. All 16 commit objects were rebuilt with it in author and committer headers, retaining trees, author names, timestamps, messages and mapped parent sequence. Future commits use the repository-local setting. The earlier table records the preceding path cleanup. Release and benchmark references in the current evidence use the replacement history.

The prepublication scan covered the single publishable branch, 16 commits, 143 trees and 277 unique blobs with filename, credential, email, personal path and confidentiality checks. All 24 historical PNGs were inspected as synthetic product screenshots or previews. No private archive, backup bundle or profile was pushed. Before and after publication, all 16 superseded SHA lookups on the replacement returned HTTP 422 with “No commit found for SHA”. All eight lifecycle records returned HTTP 200 to an anonymous client. [Public repository](https://github.com/Abhitechdev/PayloadProof) · [Verification of rewritten history](https://github.com/Abhitechdev/PayloadProof/actions/runs/46899820159)
