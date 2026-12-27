# Tasks

## 1. SQLite publication evidence

- [x] 1.1 Extend the Watch metadata reader with a strict official chronology parser and dated metadata fixture (including 3.53.6/3.53.7), documented provenance, 404-only corroboration, truthful evidence and one invocation-local read; extend discovery tests for successful individual pages without extra requests, exact plain/linked version/date matches, multiple 404s, incomplete/invalid/ambiguous chronology, missing/mismatched version/date/check-in origin, other statuses and transport failures; run the discovery suite.
- [x] 1.2 Document the exact evidence rule, fixed floors, strict failure and artifact provenance in the official-discovery section of `docs/watch.md`; check consistency with the tests and delta specification.

## 2. Planning and existing handoff

- [x] 2.1 Preserve existing pair eligibility and history checks; after those checks, fail explicitly on any otherwise eligible chronology-only SQLite identity under the present A-inputs acquisition limitation. Test both channels, published-history exclusion, older confirmed releases alongside a newer eligible pair, the 0.5.0 composition yielding an empty plan, and a potentially eligible unsupported release yielding failure rather than a partial or empty plan; document the limitation in `docs/watch.md`; run the Watch planning/producer suites.
- [x] 2.2 Verify end-to-end injected Watch results for the recurring-404 regression, empty success, complete nonempty plans and actual failures, including the unchanged notification consumer's no-send and existing-candidate behaviors; run `node --test tools/watch/tests/*.test.mjs`.

## 3. Integration checks

- [x] 3.1 Run `sh tools/check-repository.sh`, `sh tools/test-repository.sh` and strict OpenSpec validation; review that only the scoped implementation/tests/guide and Change artifacts differ, with no source locks or publication/notification policy modified. Preserve failures and leave post-Apply 42P Verification and archive to their separate workflows.
