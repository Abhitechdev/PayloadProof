# Trust boundaries

| Boundary | Asset or failure | Control and verification |
|---|---|---|
| Text or file to parser | Silent key replacement, excessive memory or precision loss | Byte, nesting and node bounds, key checks and numeric round-trip checks. YAML aliases and custom schema dialects are rejected. |
| Schema to validator | Unbounded work or remote retrieval | Keyword allowlist, bounded proof generation, dedicated browser worker and packaged process deadline. |
| Engine to report | False compatibility or an invalid proof | Positive directional inclusion, root validation, independent fixture labels and AJV replay. |
| Report to user | Private values in an export | Explicit download/copy only. Browser tests exercise network requests, clipboard and reload. A user can share the resulting file. |
| Repository to CI | Untrusted inputs influencing execution or logs | File inputs, fixed process entry points, bounded execution, minimal summary and read-only workflow permissions. Hosted execution is pending. |

Users control the local machine, browser extensions, output files and clipboard. See [security policy](../SECURITY.md) and [test evidence](../codex-evidence/04-test.md).
