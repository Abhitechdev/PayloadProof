# Failure scenarios

| Synthetic change | Affected party | Observable evidence |
|---|---|---|
| A payment producer starts sending a refunded status. | The deployed consumer accepts only paid. | The response-direction fixture yields the JSON string `"refunded"`. |
| A service starts requiring an identifier. | An independent caller omits it. | A previously valid request without the identifier is rejected. |
| An amount becomes a string. | An older mobile decoder expects an integer. | The demo produces a complete response with a string amount and the validator identifies the type error. |

Contract testing and compatibility guidance document the underlying problem. The examples are synthetic and provide no estimate of incident frequency or willingness to adopt. [Pact](https://docs.pact.io/) · [Google AIP-180](https://google.aip.dev/180) · [Runnable scenarios](../demo-script.md)
