# Benchmark methodology
Commit `11760bb` froze the corpus before the first evaluation. The fixture module imports no engine code. It declares 25 strict-subset relationships with reasons, places them in root, property and array contexts, and assigns labels from language inclusion and the request/response policy. Each family contributes four breaking cases, three compatible changes and two equivalent changes. Another 25 cases exercise excluded constructs. Cases within a family are related. There are 250 directional scenarios, not 250 independent real-world API changes.

The development split contains 200 cases. Every fifth family and every fifth exclusion belong to a 50-case holdout. The first development run detected 30 of 80 expected breaks and passed 28 expected breaks. See [original results](../benchmarks/baseline-development.json). The holdout was first run after the structural inclusion change. The fixtures and both splits remain unchanged. OpenAPI extraction, security checks, generator compilation and random properties have separate tests and contribute no rows to this corpus.

| Metric | Final count |
|---|---:|
| Breaking precision | 100/100 reported breaks |
| Breaking recall | 100/100 expected breaks |
| Severity accuracy | 250/250 cases |
| False-safe rate | 0/100 expected breaks |
| Incomplete rate | 25/250 cases |
| Unsupported detection | 25/25 exclusions |
| Witness coverage | 100/100 expected breaks with a valid proof |
| Witness correctness | 168/168 emitted proofs replayed |

The runner instantiates AJV separately to replay each complete JSON witness. The holdout scored 50/50 on severity and 20/20 on breaking recall. These figures characterize this corpus. After a build, run `node benchmarks/run.mjs all results.json`. Per-case labels, proofs and rule IDs appear in [results](../benchmarks/results.json).

The five later external-evaluation scenarios are stored under fixtures/evaluation, have separate expected outcomes and do not contribute to any frozen-corpus count. [External evaluation](evaluation-guide.md)
