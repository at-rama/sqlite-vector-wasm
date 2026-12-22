# Tasks

## 1. Scope and publication input

- [x] 1.1 Adjust the complete-diff classification in `tools/acceptance/scope.py` (or its bounded adapter) to identify only recognized documentation/Site/demo paths; test README, Usage, demo pin, combinations, site additions/modifications/deletions, unknown/outside and mixed paths, rename endpoints, earlier commits, unknown/empty comparisons, non-regular inputs and manual dispatch with `tools/acceptance/tests/scope.test.mjs`.
- [x] 1.2 Connect positive exact-head published selection to the scope decision by reusing the existing Site resolver; test actual resolver contract with deterministic release/receipt/archive fixtures, including an unchanged candidate profile after publication, exact matched identities and negative cases (unpublished/pending, partial, missing/wrong receipt, digest/commit/descriptor mismatch, API failure, ambiguous selection and fallback-only eligibility). Assert that none of the negative cases can return non-applicable. No live publication, build or registry writes.

## 2. Required CI result and handoff

- [x] 2.1 Update Acceptance workflow wiring and diagnostics/aggregate messaging as needed; ensure the scoped skip always entails applicable Site, with the current publication/example/demo and preview controls intact. Test the scope/composition/Site aggregate matrix (success, skipped, failed, cancelled, missing, inconsistent applicability) and the absence of an exact candidate handoff when Site unexpectedly requires one; retain the complete same-run producer/handoff for candidate PRs. Keep existing protected context and read-only selection permissions.
- [x] 2.2 Update the relevant existing contributor documentation to explain both paths, the persisted profile versus effective published selection, preserved stable fallback, and that npm documentation is the immutable release snapshot. Verify the described commands and path classification against the implementation; retain existing independent demo and stable selection controls.

## 3. Integration and non-regression

- [x] 3.1 Run the existing Acceptance tests, relevant Site eligibility/gate/workflow/example/publication tests and repository suites with deterministic evidence of the nominal and negative paths, including a #103-shaped diff against a completed release, product/mixed qualification and incomplete publication retaining the prior eligible stable source. Demonstrate the exempt path invokes no production/archive producer and does not invent qualification evidence; do not claim a new publication from fixtures.
- [x] 3.2 Run canonical repository check, registered repository tests, mandatory locked harness install/deps/smoke and strict OpenSpec validation; retain results with their identities/limits for subsequent Verification. Preserve all unaffected product tests and requirements; do not perform release, merge, archive or sync in Apply.
