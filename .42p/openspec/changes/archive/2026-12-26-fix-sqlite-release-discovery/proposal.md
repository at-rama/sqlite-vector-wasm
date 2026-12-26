# Proposal

## Why

[Watch #16](https://github.com/at-rama/sqlite-vector-wasm/actions/runs/51799629552) failed on 2026-12-25 during SQLite discovery: its required individual release page for 3.53.7 returned 404. The official [release chronology](https://sqlite.org/chronology.html) records 3.53.7 (2026-12-04) and 3.53.6 (2026-11-13) without links to individual release notes; absence of notes alone is not absence of publication.

## What Changes

- Retain Fossil discovery and valid individual release evidence; for an individual release page returning 404, corroborate the exact tag version and date with the official SQLite chronology and record the actual evidence.
- Preserve explicit failure on unavailable, incomplete, ambiguous or contradictory required evidence. Never silently skip an unresolved tag or fabricate publication evidence.
- Apply the unchanged pair eligibility and history rules to confirmed publications. If a pair that would enter the plan depends on a chronology-only SQLite identity that the current acquisition contract cannot resolve, fail explicitly with the A-inputs limitation rather than propose an unpreparable job.
- Preserve complete successful empty/nonempty results, explicit failures, notification handoff, discovery floors and all existing preparation/publication boundaries.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `upstream-watch`: alternate official SQLite publication evidence and explicit handling of the existing acquisition limitation.

## Impact

Exactly one realization unit: **A-watch**, from the [current Allocation](../../../../engineering/2026-10-04_sqlite-vec-wasm_allocation_edit-0.1.md), SHA-256 `7a0c37509b1e45e0143dbdd583e56529eede3be8ca876e050b2baf963906d572`, at main `4244ad0863b46bae0451e7d4cadd348ba7205b8e`. See [coverage](coverage.md).

Expected changes are limited to Watch discovery, planning guard, fixtures/tests and `docs/watch.md`. No dependencies, pin, Capture, Allocation, acquisition resolver, forecast policy, workflow notification, runtime or distribution release change. No Apply, archive, live dispatch or publication is authorized by this proposal.
