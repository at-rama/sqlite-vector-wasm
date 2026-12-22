# Proposal

## Why

Independent documentation and demo publication is already instituted and implemented by Site, but automatic package Acceptance still treats README/demo-pin diffs and a persisted candidate profile as requiring a new production run. PR #103 qualified an unpublished fixture archive although its Site preview and subsequent stable deployment exercised the already published 0.5.0 archive from PR #102.

## What Changes

- Realize exactly `A-acceptance` at Allocation snapshot `458b5f74b32d0bf04c75d49eadda9d5ec8ca91a1` (see coverage.md). Preserve its complete current production/browser matrix and candidate and definitive archive obligations.
- Make automatic PR package qualification non-applicable only when the complete change is confined to recognized documentation/Site/demo inputs and the existing publication resolver establishes an exact already published documentation selection for that head. Do not equate the authored candidate profile with an unpublished runtime.
- Preserve conservative full qualification on product-affecting or unknown diffs, candidate-archive needs or unestablished publication eligibility; preserve applicable Site checks and the required aggregate acceptance result on every path.
- Reuse the published archive for Site, without creating, relabeling or publishing an archive in the independent path. Retain independent demo identity, publication-before-stable promotion and the existing stable fallback.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `browser-acceptance`: clarify and enforce the existing non-applicability boundary for automatic package qualification when Site consumes an established published archive; preserve all other acceptance requirements and scenarios.

## Impact

Acceptance scope and required-result integration, their regression tests, read-only reuse of the Site resolver and applicable contributor documentation. No new workflow or gate, no change to Release, Site deployment/qualification, product/runtime/packaging semantics, published archives, demo pin, Captures, Allocation or general 42P canon. Badge-contract reconciliation is outside this Change.
