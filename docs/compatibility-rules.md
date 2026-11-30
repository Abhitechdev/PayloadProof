# Compatibility rules

Request compatibility asks whether a payload formerly accepted can become rejected. Response/webhook compatibility asks whether a payload newly accepted can be rejected by an existing consumer.

Implemented rule identifiers: `PP-TYPE`, `PP-ENUM`, `PP-PROPERTY-ADDED`, `PP-PROPERTY-REMOVED`, `PP-REQUIRED-ADDED`, `PP-REQUIRED-REMOVED`, `PP-LOWER-BOUND`, and `PP-UNSUPPORTED`. A rule is marked `BREAKING` only when the produced bounded witness validates in the candidate/baseline relationship appropriate to its direction; otherwise it remains a warning.
