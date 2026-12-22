# Design

## Context

Acceptance currently uses the complete base/head diff, but `scope.py` only exempts `site/` and makes the persisted candidate profile a veto. The ordinary post-publication profile remains `candidate`; `eligibleSource` in `tools/site/eligibility.mjs` instead resolves the descriptor, lock, completed publication and exact archive for a given commit. The #103 PR qualified a fixture despite Site's published selection. The #103 main deployment records distinct documentation and publication commits; no new publication occurred. The existing required aggregate already accepts an intentionally skipped composition when applicable Site succeeds.

## Goals / Non-Goals

**Goals:** Make the exemption a conservative conjunction of full-diff scope and positive exact-head publication eligibility; retain all product evidence requirements and the existing Site gate.

**Non-Goals:** A separate selector/registry, new workflow, new proof format, changes to stable-source fallback, release policy, demo acquisition or qualification matrix. No optimization of Site's existing example/browser checks.

## Decisions

1. **Classify the full comparison before doing any publication lookup.** Keep exact event base/head binding, compare validity, no-renames path enumeration (both endpoints), and conservative default. Allow only `site/**`, `README.md`, `docs/usage.md`, `tools/site/demo-runtime.json` for the newly verified exemption. No broad `tools/site/**` or `docs/**` exemption; qualification tooling, lock, descriptors, unknown paths and ambiguous or non-regular input changes remain conservative. Manual qualification is unchanged; do not introduce a main Acceptance trigger.
2. **Use the effective published selection, not the raw profile.** Invoke the existing read-only `eligibleSource`/publication validation from the Acceptance scope through a small adapter using the exact PR head/event repository, verified Git checkout and read-only GitHub token. In the current descriptor path require an explicit successful completion result and the exact published Vector archive selection (including release, commit, version, manifest and archive digest). Do not use `stableSource` history fallback or preview candidate fallback to establish non-applicability. A legacy/unknown profile without matching completion evidence, malformed response, missing receipt, unavailable API, or missing/ambiguous match cannot exempt. Keep package producer applicable on an unestablished selection or fail the required check explicitly; no invented or cached verdict. Reuse validation code; no new persistent selector, dependency or infrastructure.
3. **Keep the existing Site contract independent.** For the exempt path force/require the applicable Site check; the composite gate must reject a missing or unexpected Site result. Site independently selects and acquires the exact published archive, exercises Usage in browser/Worker and performs existing shell/demo/preview checks. If its selection ceases to be eligible or requires candidate evidence, the absence of an exact same-run candidate artifact cannot pass. Do not bypass identity/freshness guards or treat an intentional skip as complete product acceptance. Diagnostic output should identify the selected published subject or conservative reason, not assert a new publication. Preserve explicit same-run candidate handoff for genuine full qualification. Adjust `ci.py` messaging (currently says all paths are under site/) without changing required context names or privilege boundaries.
4. **No stable promotion change.** The current Site workflow keeps durable publication validation, exact selected archive, previous eligible stable source on publication pending, demo overlay and pre-deploy guards. A new merged delivery candidate still needs definitive qualification and completed npm/GitHub publication. A normal published-docs revision can advance independently; packaging still copies canonical docs at the next actual release.

Alternatives rejected: exemption by path alone or raw profile (unsafe or overly conservative); building a new fixture for published-only Site (redundant); distinct publication workflow/metadata store (unnecessary); repinning profile on every release (duplicative state and authority).

## Risks / Trade-offs

- Broader exemption hides product changes → explicit bounded allowlist, complete diff with rename endpoints, reject uncertain state; prove mixed and earlier-commit product diffs still qualify.
- Publication availability changes between jobs → independent Site validation remains required; no false successful skip. Read-only resolver failure does not authorize exemption.
- Existing docs in archived npm package differ from newer public pages → archive remains immutable and truthfully attached to its original revision; current Site uses published runtime, not rebuilt bytes.
- Repeating a read-only identity check incurs small overhead; preferable to a new producer, cross-job cache protocol or weakened assurance.
- A PR changing this harness remains full-scope; prove the exempt path with controlled complete-diff and resolver fixtures, then observe an actual ordinary docs/demo PR after integration. Do not fabricate a release to test it.

## Migration Plan

Integrate by the existing protected PR and Verification/Archive gates; no migration of published artifacts or selections. The normal merge is not a distribution candidate. Reverting the scoped change restores the prior conservative qualification behavior without altering publication or site data.
