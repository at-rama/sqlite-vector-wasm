# Browser acceptance delta

## MODIFIED Requirements

### Requirement: Vector-only complete acceptance outcomes
Acceptance SHALL return failure on any mandatory failed or unavailable gate and retain available diagnostic outcomes with evaluated identities. A successful verdict SHALL require the complete required production/browser matrix for its identified composition; partial, historical or other-engine results SHALL NOT substitute for missing current evidence. Automatic applicable PR CI SHALL qualify only the current Vector composition once from isolated fresh state and retain complete exact-head evidence/archive artifacts for its dependent consumers. Definitive integrated qualification remains separate and mandatory for the actual final archive. Automatic main Acceptance and Release PR-exercise jobs SHALL NOT duplicate this producer. Automatic Site-only non-applicability SHALL require both a complete diff confined to recognized documentation, Site and demo inputs and an exact eligible, completely published documentation archive for that PR head; no candidate archive may be required. The required aggregate SHALL still enforce applicable Site qualification and preview delivery. Non-applicability SHALL NOT be recorded as product qualification.

#### Scenario: Complete success
- **WHEN** every mandatory production and browser gate passes for the identified revision and payload
- **THEN** the result supplies a complete successful acceptance record for downstream evaluation without claiming publication or human merge approval

#### Scenario: Incomplete or failed run
- **WHEN** a gate fails, remains unavailable or execution stops early
- **THEN** the operation returns nonzero and records available outcomes and diagnostics without issuing a successful acceptance handoff or reusing an earlier pass

#### Scenario: Complete Vector automatic CI qualification
- **WHEN** automatic package acceptance applies to a PR revision
- **THEN** the current Vector composition executes every required production/browser case from fresh state and preserves exact payload/evidence artifacts; any required failure or unavailable prerequisite prevents aggregate success, and no legacy composition job or successful skip supplies coverage

#### Scenario: Single-composition manual and downstream qualification
- **WHEN** a manual or existing downstream caller qualifies a supplied payload identity
- **THEN** the selected composition yields its own exact-byte success handoff, omitted selection retains the default, and no second composition is published or substituted

#### Scenario: Required CI evidence unavailable
- **WHEN** a successful CI qualification cannot preserve its required report and exact payload artifact, or a later consumer cannot obtain matching evidence
- **THEN** it cannot establish a complete usable acceptance handoff or publication applicability from workflow status alone

#### Scenario: Shared exact candidate input
- **WHEN** applicable PR product qualification succeeds
- **THEN** dependent Site/example checks consume that run's exact head/archive through explicit job dependencies and validated artifact handoff, without polling another workflow or producing another product archive

#### Scenario: Qualified candidate source differs
- **WHEN** another commit, archive, source lock, forecast identity or incomplete report is supplied to Site or reviewed for Release
- **THEN** the handoff is rejected; a successful unrelated workflow cannot supply applicability

#### Scenario: Preparation ends before product qualification
- **WHEN** manual dispatch has prepared coherent candidate sources/notices/documents
- **THEN** its PR remains qualification-pending and the single PR producer performs the full production/browser path after opening, with no dispatch product qualification

#### Scenario: Independent published documentation and demo changes
- **WHEN** an automatic PR changes only recognized Site inputs, including README, Usage or the explicit demo runtime selection, alone or in combination, and exact-head documentation selection resolves to a matching completed publication with verified archive identity
- **THEN** the composition producer is not applicable, no new archive is constructed or published, and the required aggregate requires applicable Site checks against the published selection and preserves the independently selected demo runtime unless that selection was explicitly changed

#### Scenario: Persisted candidate profile after publication
- **WHEN** an otherwise eligible Site-only PR retains the authored candidate profile of a completed release
- **THEN** the effective verified published selection governs applicability; the profile marker alone does not require the candidate archive producer

#### Scenario: Product or ambiguous changes
- **WHEN** an automatic PR changes runtime, source lock, release descriptor, packaging, production or qualification tooling, or its complete comparison is missing, empty, untrusted or ambiguous, including moves across the recognized boundary
- **THEN** full product qualification remains required even if Site inputs also change; no earlier publication or successful Site check substitutes for it

#### Scenario: Publication eligibility unavailable
- **WHEN** the archive required by the documentation is unpublished, incomplete, unmatched, unverified, or its eligibility cannot be determined
- **THEN** the independent path is not authorized; full candidate qualification remains required where applicable or the required check fails, with no bypass based on a profile marker, fallback stable revision or workflow success alone

#### Scenario: Site-only aggregate fails closed
- **WHEN** the independent path is selected but the applicable Site result or preview delivery is failed, missing, cancelled or skipped, or Site cannot validate the exact required published selection
- **THEN** the required acceptance result fails; an expected composition skip is not sufficient for merge readiness
