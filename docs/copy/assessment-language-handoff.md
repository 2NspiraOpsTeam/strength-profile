# Assessment-question copy handoff — issue #3

Maya copy draft, 2026-12-09. Source main: `5e19c02eedca3d5ed07f4d019bfff48f3ede9c31`.

## Deliverables

- `assessment-config.proposed.mjs`: complete proposed replacement copy for `lib/assessment-config.js`. This is a review artifact in docs, not imported by the application. All 24 prompts, four section descriptions and five scale descriptions are supplied; question IDs, order, dimension mappings, dimensions, section titles, response values, numeric labels and short labels are unchanged.
- `assessment-copy-validation.json`: executed structural and scoring-function parity results. Compared full `scoreAssessment` outputs for empty input, five uniform response sets and 1,000 deterministic mixed sets: **1,006 identical outputs**. Existing source files were fetched at the pinned revision; only temporary module import paths/extensions were adapted to run Node. This proves mapping/calculation parity for those inputs, not wording equivalence or product correctness. Known ties, fallback profiles and invalid-response handling remain #9/#4 dependencies.

## Introduction copy for Cleo

Place immediately before the first assessment question:

**Answer for the way you usually work**

**Think about recent work experiences, not an ideal version of yourself. Choose the response that fits best; there is no benefit to choosing a higher number. If an example depends on the situation, use what is most typical for you.**

Section descriptions and all question strings are in the proposed module. Keep the existing scale's visible short labels; the new descriptions reduce repetitive value judgments. Do not replace five ordered choices with a different scale or add reverse-scored items.

## Semantic review notes — do not skip

- Most edits remove “naturally” or simplify syntax without changing the intended dimension. q1 deliberately retains its original comparative “others miss”; this is a self-report prompt, not a claim that results prove superior insight.
- q11 changes “energized by improving existing systems rather than just accepting them” to “Improving existing systems gives me energy.” It removes a potentially judgmental contrast, but Adam should confirm retained dimension meaning before adoption.
- The lowest scale description no longer equates “uncharacteristic” with “draining”. A low endorsement does not automatically establish an energy drain. Highest description no longer asserts demonstrated value. Although values and short labels stay fixed, these descriptive changes require methodology review; computational parity is not psychometric equivalence.
- q17 retains the original preference for action over prolonged analysis, not an assertion that speed is always better. Keep it a personal response, not a team performance standard.
- q20 preserves the original combined thinking/listening construct rather than splitting it into two new items. Any future construct redesign belongs to Adam, not this copy change.
- No claim of scientific validation, diagnosis, hiring fitness or guaranteed work performance is added.

## Implementation and acceptance

Cleo applies reviewed strings to the real config and introduces the short question guidance. Preserve every key, order, scale value and dimension association. Do not automatically import docs into the product. Adam reviews the semantic notes above; if changing wording further, rerun structural/parity checks and record the exact source/implementation head.

Pending rendered checks: mobile wrap for the longest prompts; all five response labels/descriptions visible; keyboard and screen-reader choice naming; selected state and next/previous persistence; no response selected by default; unchanged question progress and section transitions. Check ties/incomplete results against #4/#9 separately; this task does not fix them.

Copy/structure validation is complete for this draft. Semantic sign-off, Cleo implementation, build and rendered mobile/accessibility QA remain pending. Keep issue #3 open until implemented acceptance is verified. No merge, deployment, sign-in, outreach or spend.
