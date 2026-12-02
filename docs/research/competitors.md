# Developer workflows reviewed

| Tool | Workflow documented by the maintainer |
|---|---|
| [oasdiff](https://www.oasdiff.com/) | Reviews OpenAPI changes from a CLI or GitHub Action and surfaces them on pull requests. |
| [OpenAPI Diff](https://github.com/OpenAPITools/openapi-diff) | Compares two OpenAPI descriptions and reports changes. |
| [Pact](https://docs.pact.io/) | Tests HTTP and message interactions against consumer expectations. |
| [quicktype](https://quicktype.io/) | Infers types and generates code from JSON in a browser, CLI or build. |
| [jsondiffpatch](https://github.com/benjamine/jsondiffpatch) | Computes deltas between JavaScript values and applies patches. |
| [Live Types](https://www.livetypes.com/) | Infers types and validators from samples and compares saved snapshots in the browser. |
| [Graph Tools](https://tools.graph.ws/api-contract) | Offers payload drift and OpenAPI change inspection. |
| [JSON Workbench](https://jsonworkbench.dev/tools.html) | Compares JSON values side by side and provides code generation and editing tools. |
| [SafeWebhook](https://safewebhook.com/tools) | Offers webhook testing, replay, signature checking and payload comparison. |
| [AJV](https://ajv.js.org/) | Compiles schemas to instance validators. PayloadProof uses these validators to check both ends of a proof. |
| [Zod](https://zod.dev/) | Defines runtime validators with static TypeScript inference. It is a target of the artifact generator. |

The product choice is to give a developer a complete JSON instance they can replay against both contracts. These observations come from first-party documentation. Hands-on comparisons of competitors’ offline behavior, proof coverage and setup time remain unmeasured.
