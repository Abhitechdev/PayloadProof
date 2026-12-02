# Intended users

These are design hypotheses grounded in documented integration workflows. No interviews or adoption measurements were conducted.

| Role | Question the product should answer |
|---|---|
| Payment integration engineer | Which event body can the producer emit that my existing handler rejects? |
| Backend developer | Will clients that omit a previously optional field still work? |
| API platform engineer | Which direction should this review enforce for a request or a response? |
| Frontend developer | Which consumer type and validator need to change together? |
| Mobile developer | Which response could break a client released before the server change? |
| Full-stack developer | Can I bring a browser finding into a command-line regression test? |
| QA automation engineer | Which concrete instance can I add to my regression data? |
| DevOps engineer | Can CI distinguish an invalid input file from a verified break? |

Stripe documents delivery to webhook endpoints. Google's compatibility guidance discusses field changes affecting existing clients. Pact documents consumer/provider contract testing. [Stripe](https://docs.stripe.com/webhooks) · [AIP-180](https://google.aip.dev/180) · [Pact](https://docs.pact.io/)
