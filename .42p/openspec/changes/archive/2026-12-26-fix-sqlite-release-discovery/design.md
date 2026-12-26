# Design

## Context

`tools/watch/discovery.mjs` reads and validates the Fossil tag table, then fetches each synthesized individual release-page URL and checks its title against the tag version/date. A single 404 currently stops the run before publication/candidate state is read. SQLite's [official source retrieval guidance](https://sqlite.org/getthecode.html) treats the [release chronology](https://sqlite.org/chronology.html) as an index of official release check-ins; the chronology has both linked and unlinked version labels.

`tools/inputs.py` currently requires an individual release page with a matching title for explicit SQLite selection, independently of archive SHA3-256 evidence. Watch must not reinterpret that resolver or claim it has prepared a source.

## Goals / Non-Goals

Recognize official publications without individual notes, preserve strict metadata validation, and distinguish confirmed but currently unpreparable identities from genuine incomplete discovery. Retain the existing flow, fixed floors, policy and notification handoff. No new dependency, network service, cache across runs, exclusion list, retries, source fallback, acquisition redesign or publication change.

## Decisions

1. **Narrow alternate evidence.** Keep the existing successful individual release-page path and exact version/date title validation. Only on HTTP 404, fetch the official chronology through the existing invocation-local cached reader (at most one chronology read per run). Parse the observed release table, validating page/table completeness and structure, recognized exact dates and version labels (linked or plain), official check-in links, unique relevant identities and absence of contradictory dates. Compare exact version and date against the already validated Fossil record. Do not treat a tag alone, a development snapshot, draft page, login/challenge page, unrelated markup or an arbitrary 404 as publication evidence. Fail on other HTTP/network failures, invalid body or mismatches. Do not silently drop disputed releases. Prefer this bounded branch to replacing the normal reader or moving the discovery baseline.

2. **Truthful inventory.** Preserve version, date, Fossil inventory and tag timeline. For chronology-confirmed records, retain the actual chronology URL and check-in link as publication evidence, distinguish the unavailable individual page and its 404 status, and never represent it as a verified release page. Keep ordinary records compatible; the existing version-keyed planning/result envelope remains intact.

3. **Single eligibility decision.** Use the existing `makePlan` loops, shared channel references, no-regression/progression checks and published-pair exclusion. Only after a pair passes these checks, reject a chronology-only SQLite identity with an explicit A-inputs diagnostic before returning any successful plan. This is a conservative support check, not a second selection policy. Do not change the acquisition contract or use chronology to authorize archive acquisition; no known-unpreparable eligible pair may be dropped silently. An older publication that cannot enter any eligible unpublished pair need not block the rest of the plan. With latest SQLite 3.55.0, both 3.53.6 and 3.53.7 fail the existing lower bound in both channels.

4. **Existing boundaries.** The current producer catch path, Summary and failure artifact report errors; a complete empty plan remains a success, and the unchanged notification consumer receives no mail-eligible result for empty/error outcomes.

## Risks / Trade-offs

- Upstream table changes, partial responses or conflicting observations → strict structural and identity checks, failure with diagnosis; use dated metadata-only fixtures and synthetic corruption cases, no permissive HTML scraping.
- Future release without notes that otherwise qualifies → explicit A-inputs limitation and maintainer escalation; do not broaden supported source resolution in this Change.
- A release changes during non-atomic reads → preserve existing observation context and fail on inconsistent evidence; no durable cache.

## Migration Plan

No data or source-lock migration. Review and integrate only after the normal A-watch Verification and archive. Use the existing manual read-only Watch for live observation when independently authorized. Reverting the scoped correction restores the old discovery behavior and may restore the recurring 404 failure; no rollback of the published distribution is needed.
