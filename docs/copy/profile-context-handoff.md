# Strength Profile: optional profile-context copy handoff

Issue: https://github.com/2NspiraOpsTeam/strength-profile/issues/2
Owner: Maya (copy); Cleo (UI implementation). Status: review-ready copy, not implemented or deployed.
Source reviewed 2026-12-09: main `5e19c02eedca3d5ed07f4d019bfff48f3ede9c31`.

## Verified source behavior and boundaries

- `components/strength-profile-app.js`: `ProfileInputStep` renders seven context fields before assessment start. No field is marked required in the inspected component. `EMPTY_PROFILE` uses empty strings. The start button sets `started` without checking context. Keep context optional.
- The app writes responses and profile input to browser localStorage under `strength-profile-v1`. It restores them on load. This is a browser-storage observation, not a complete privacy/security audit; do not claim data never leaves the device or that shared-device storage is secure.
- `scoreAssessment(responses)` does not receive profile context. The name, role, work context and goal are passed to summary generation; other fields have separate uses. Do not say every field changes calculated scores or predicts suitable jobs.
- Email is included in user-initiated follow-up mailto drafts; it is not an assessment prerequisite. No newsletter consent or automated follow-up is implemented by this handoff.
- Existing PR #11 owns landing narrative changes and PR #13 owns logo changes. This handoff does not replace or duplicate them. Adam owns scoring architecture; do not alter it under this copy task.

## Exact section copy

Location: `ProfileInputStep` / `SectionHeader`.

- Eyebrow: **Optional context**
- Title: **Put your results in context**
- Description: **Share a little about your work if you’d like. This context helps frame the reflection prompts; your assessment answers determine your scores. You can leave every field blank and still see your results.**
- Short helper below description: **Skip anything that doesn’t fit. You can start the assessment without completing this section.**

Use the existing assessment-start action; do not add an ambiguous second submit button. If the context panel remains below the hero, provide a clearly visible start action after it only if Cleo determines the long-page layout needs one; use the same existing start handler and approved start label from PR #11. No extra validation or data capture.

## Fields: final visible strings

| Existing key | Label | Placeholder / empty option | Helper |
|---|---|---|---|
| `name` | Name (optional) | What would you like to be called? | Leave blank if you prefer. |
| `role` | Current role (optional) | Choose a role, or skip | Choose the closest fit; no exact match is needed. |
| `careerStage` | Career stage (optional) | Choose a stage, or skip | Choose what best describes where you are now. |
| `workContext` | Work environment (optional) | Choose an environment, or skip | Think about the setting where you do most of your work. |
| `helpGoal` | What would you like to explore? (optional) | Choose a focus, or skip | This frames the reflection, not your score. |
| `whatDrainsYou` | What tends to take more energy? (optional) | Choose one, or skip | Choose a recurring experience, not just a difficult day. |
| `email` | Email for a follow-up request (optional) | name@example.com | You don’t need an email to view results. Enter one only if you plan to request a follow-up. |

Use real label/input associations (`htmlFor`/`id`) when implemented, not visually styled text alone. Keep optional visible rather than in placeholders only. Do not imply that entering an email sends a request.

## Option wording: display-only mapping

Keep existing stored values and keys to preserve saved profiles and downstream string use. These are label mappings, not permission to rename scoring dimensions or change selection semantics. Current selects use one string for both label and value; Cleo should implement explicit `value` and visible label if adopting different wording. Adam should review changed summary interpolation before release. Do not feed the revised question-style goal label directly into `Because you want this profile to help you ...`.

### Role

- `Founder / CEO` → Founder / CEO
- `Executive Leader` → Executive leader
- `Operations Leader` → Operations leader
- `Manager / Team Lead` → Manager / team lead
- `Creative / Marketing Professional` → Creative / marketing professional
- `Advisor / Consultant` → Advisor / consultant
- `Educator / School Leader` → Educator / school leader
- `Individual Contributor` → Individual contributor
- `Other` → Another role

### Career stage

- `Early career` → Early career
- `Mid-career` → Mid-career
- `Senior leader` → Senior leadership
- `Founder / business owner` → Founder / business owner
- `Career transition` → Exploring a career change

Career-stage options mix seniority and ownership in the current model. Keep the closest-fit helper; do not silently redefine the underlying categories as a copy edit.

### Work environment

- `Fast-moving / entrepreneurial` → Fast-moving / entrepreneurial
- `Structured / operational` → Structured / operations-focused
- `Client-facing / advisory` → Client-facing / advisory
- `Creative / project-based` → Creative / project-based
- `Mission-driven / service-oriented` → Mission-driven / service-oriented
- `Hybrid / cross-functional` → Cross-functional / mixed responsibilities

The last value is ambiguous about remote/hybrid work. Use the explicit display label above without asserting remote-work preferences; retain the old stored value for compatibility.

### Reflection focus

Keep these existing values as visible labels too; each remains grammatically compatible with the current summary interpolation:

- Understand myself better
- Improve in my current role
- Think about a new role or career move
- Work better with others
- Lead more effectively

### Energy demands

- `Repetitive routine work` → Repetitive, routine tasks
- `Constant ambiguity` → Unclear or frequently changing expectations
- `Heavy people management` → Sustained responsibility for managing people
- `Pressure to move too fast` → Pressure to move faster than I can work thoughtfully
- `Lack of structure` → Too little structure or direction
- `Too much structure` → Too many rules or rigid processes

These are self-reported context, not calculated weakness or a diagnosis. Preserve that distinction in results.

## Browser-storage notice

Proposed concise copy near the optional section:

**This app saves your answers and context in this browser so they can be restored. On a shared device, avoid entering identifying details.**

This is narrowly supported by inspected localStorage code. Before release, Cleo/Adam must verify actual production storage/network behavior and provide a tested clear-data control if one is promised. Do not add “stored only on your device”, “encrypted”, “anonymous”, “never shared”, or a clear-data CTA without evidence and working behavior. Privacy-policy approval is outside this copy handoff.

## Cleo acceptance checklist — not yet executed

1. Leave all seven fields empty; assessment can start and completed answers can show results without an email requirement.
2. Fill only one field; no validation or empty-field placeholder blocks starting.
3. Every visible label includes optional; empty select values remain empty strings.
4. Each current stored option still round-trips to its existing value. Test a saved profile from before the change.
5. For identical responses, calculated dimension/profile scores are unchanged by any context selection.
6. Check goal/work-context summary sentences after selection; no duplicated verbs or broken interpolation.
7. Enter email without pressing a follow-up action; do not show a “request sent” or subscription confirmation. Follow-up behavior must remain user-initiated.
8. At a narrow mobile width, labels and helpers wrap without clipping, horizontal scrolling or hiding the start action. Check keyboard focus and screen-reader label associations.
9. Refresh restores the current stored data; privacy notice matches actual behavior. Any clear/reset promise requires a separate verified implementation.
10. No scoring changes, new required fields, marketing consent, analytics, data upload, publication or deployment are introduced by this handoff.

## Acceptance status

Copy and field/option coverage prepared against the source revision above. Cleo implementation, rendered accessibility/mobile QA, full data-flow verification and owner approval remain pending. Issue #2 stays open until the requested implemented experience is verified. Do not claim a build/UI test from documentation validation.
