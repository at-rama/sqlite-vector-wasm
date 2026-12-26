# Spec Delta

## MODIFIED Requirements

### Requirement: Official released upstream discovery

The watch SHALL discover exact official published stable/prerelease SQLite and SQLite-Vector identities under A-inputs' admissibility, preserving suffixes and released tag/commit/source binding. It SHALL NOT discover prospective sqlite-vec candidates, acquire candidate sources or require an upstream-published Vector archive checksum where preparation legitimately establishes it. Drafts, snapshots, aliases, ambiguous or incomplete evidence SHALL fail or be excluded under the existing admissibility rules without a fabricated complete inventory.

#### Scenario: Stable and experimental publications
- **WHEN** official published versions have unambiguous admissible identities, including alpha, beta or release-candidate suffixes
- **THEN** discovery retains their exact identities and maturity for subsequent pair enumeration

#### Scenario: Official host contains a development snapshot
- **WHEN** an upstream branch, draft or development snapshot is visible on an official service
- **THEN** its hosting alone does not make it an admissible published release or authorize a fabricated prerelease identity

#### Scenario: Discovery cannot establish its inventory
- **WHEN** a required source is unavailable, truncated, contradictory or exposes an unresolved release identity
- **THEN** the watch reports unsuccessful discovery without presenting the result as an empty or complete plan

#### Scenario: Released Vector binding without a published archive checksum
- **WHEN** an official non-draft Vector release has unambiguous exact release/tag/commit source metadata but no published archive checksum
- **THEN** discovery can retain its admissible metadata without downloading the source archive or rejecting A-inputs' preparation-time pin policy; build and integrity qualification remain subsequent controls

#### Scenario: Development header does not establish a release
- **WHEN** a prospective alpha appears only in a branch, header or artifact
- **THEN** it is not proposed as a published release, regardless of an official host or npm alias

#### Scenario: Official SQLite publication without individual release notes
- **WHEN** an exact SQLite version tag has a valid date, its individual official release page returns 404, and the complete official SQLite chronology unambiguously corroborates that exact version and date with an official check-in link
- **THEN** discovery retains the confirmed publication and identifies the chronology as its publication evidence rather than claiming the unavailable page was verified

#### Scenario: Required SQLite publication evidence remains unresolved
- **WHEN** the individual release page returns 404 and the official chronology is unavailable, incomplete, unrecognized, ambiguous, missing the exact version, or contradicts the tag identity or date
- **THEN** discovery fails explicitly; a missing or unverified version cannot be silently omitted to produce a complete plan

#### Scenario: Other release evidence fails
- **WHEN** the individual release page returns a non-200 status other than 404, its identity or date is contradictory, or the request fails
- **THEN** discovery fails and does not use the chronology to mask the error

#### Scenario: Confirmed historical SQLite publication cannot enter the plan
- **WHEN** a chronology-confirmed SQLite publication without an available individual release page cannot form an eligible unpublished pair under the unchanged channel references and history exclusions
- **THEN** its acquisition limitation does not prevent a complete plan for the remaining publications

#### Scenario: Otherwise eligible pair lacks supported SQLite acquisition identity
- **WHEN** a chronology-confirmed SQLite publication without an available individual release page would otherwise enter the plan, but A-inputs requires that page for its current source resolution
- **THEN** planning fails explicitly with the unresolved A-inputs dependency rather than advertising an unpreparable pair or presenting an incomplete plan as complete
