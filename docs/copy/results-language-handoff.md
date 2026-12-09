# Results-language handoff — Strength Profile #4

Owner: Maya (final draft copy); Cleo (UI implementation); Adam (scoring/data contract). Review-ready, not implemented. Source: main `5e19c02eedca3d5ed07f4d019bfff48f3ede9c31`, read 2026-12-09. Related: #2 / PR #17 for optional context; #5 for interpretation; #9 / PR #16 for scoring architecture. Preserve existing PRs, keys, dimension IDs and scoring formula.

## Baseline reproduced in this run

Executed existing source modules under Node, changing only temporary import extensions to `.mjs`. No application modifications.

| Input | Observed existing behavior | Meaning for implementation |
|---|---|---|
| All 24 answers = 5 | Eight dimensions at 100; Creative Catalyst; summary singles out Strategic Insight | Must not claim a unique strongest trait, unique profile or low/friction group. |
| All 24 answers = 3 | Eight at 50; same profile and specific summary | Same tie requirement; different magnitude does not break ties. |
| No answers | Eight at 0; same completed-looking profile/summary | Require validated completion before result copy; no fallback profile. |
| Strategic Insight + Execution Drive answers = 5; others = 1 | Those two at 100; others 0; fallback Strategic Synthesizer includes Advisory Judgment instead | Show actual leading pair without an unrelated profile. Adam owns classifier change. |

These are baseline defect observations, not passing product acceptance tests. Source inspection also confirms empty context cards, a singular strongest-dimension card, inferred energy/friction claims and email-request wording that overstates a mailto action.

## Rendering precedence and exact state copy

Evaluate in this order, using validated answer completeness and numeric scores from Adam's implementation. Never infer readiness from a profile object existing. Do not introduce approximate tie thresholds as a copy change.

1. **Incomplete or invalid answers:** title **Your reflection is not complete yet**. Body **Answer all 24 questions before viewing a complete profile. Review any missing or invalid answers, then return to your results.** Action **Return to assessment**. Hide profile, score chart and completed-results guidance. Avoid labeling this input failure as a low score.
2. **All scores equal:** title **Your self-ratings are even across all eight areas**. Body **Your answers don’t identify one area as stronger than the others. Explore the eight areas and choose a recent work example that helps you decide which patterns feel most useful.** Show all eight areas without ordinal rank. No single profile, unique collaboration role or rank-derived friction. For all-0 complete answers, add **You selected the lowest response for every question. Consider whether the prompts fit your experience and whether your answers reflect how you usually work. This does not mean you have no strengths.** Do not confuse complete all-1 input with missing answers.
3. **Multiple dimensions tied at the highest score, but not all equal:** title **Several areas share your highest self-rating**. Body **{joinedTopTitles} received the same self-rating. The display order does not make one a stronger result. Compare these areas with examples from your recent work.** Include every tied top title. Do not choose a single collaboration identity from array order.
4. **A unique highest score:** title **Your highest self-rated area: {topTitle}**. Body **You rated {topTitle} more highly than the other areas in this reflection. Think of a recent task where this pattern helped—and one where another approach was useful.** This is relative self-rating, not measured skill or population rank.

If the top-two selection has a tie at its cutoff, do not promote an arbitrary pair to a profile classification. Distinguish this from a unique pair whose internal scores happen to match. A named profile may be offered only when Adam's contract establishes an unambiguous matching pair. Describe it as a working lens, never a validated type. If no exact pair matches, use **Your contribution patterns** and **Your leading areas are {actualPairTitles}. Explore how they work together; this combination does not need a single profile label.** Do not use the existing default profile as if matched.

## Exact results-surface replacements

| Source surface in `components/strength-profile-app.js` | Final label / copy | Condition |
|---|---|---|
| Results eyebrow | Your work-pattern reflection | Complete valid results only |
| Main heading | Patterns to explore in your work | Use state-specific summary above |
| Overall Score badge | Average self-rating: {overallScore}/100 | Optional secondary detail, not success badge or percentile |
| Badge/chart helper | These scores summarize your responses, not ability, performance or comparison with other people. | Always accompany numeric summary |
| Top profile card | A working lens | Only unambiguous supported profile; helper: **A starting point for reflection, not a fixed type.** |
| Strongest dimension | Highest self-rated area / Highest self-rated areas | Singular only for unique top; include tied members otherwise |
| Best-fit work / Work-fit | Work settings to explore | Use qualified prompts below, not job suitability |
| Top 5 Natural Operating Strengths | Your higher self-rated areas | Do not imply five distinct ranks when tied |
| Strength score | Self-rating: {score}/100 | Never percentile or proficiency |
| Energy drivers | Tasks worth reflecting on | Helper: **Which of these actually gives you energy? Your ratings alone can’t answer that.** |
| When this profile feels most true | Check the pattern against experience | Use reflection prompts below |
| Friction zones | Areas to explore with support | Only when scores differ; no inverse inference from low rank |
| How you naturally create value | A possible contribution pattern | Working lens only; neutral fallback otherwise |
| Manager / team guidance | Conversation prompts for your team | Use questions, not assignment instructions |
| 2Nspira next step | Try one small experiment | Use action copy below |

At a five-item display cutoff, expose every dimension tied at that cutoff or explicitly offer a complete equal-status list. Never silently hide a tied member as though it scored lower. Keep full chart accessible through text/list alternative. Scores remain the existing calculation; this handoff does not authorize changing it.

## Optional context, without empty dashboards

Omit blank Name, Career stage, Goal and other placeholder cards. Remove “Not provided”, “Role not provided” and “Draining work not provided” from primary results. If name/role exists, show a compact optional context line with only provided values. No context: one action **Add work context (optional)**, helper **Your results are available without it.** Cleo must connect the action to the existing edit/context flow before displaying it.

Optional summary suffixes:
- Work environment supplied: **You described your work environment as “{workContext}”. Which of these patterns fits that setting, and which does not?** No “especially likely” predictive assertion.
- Goal supplied: **You wanted to explore “{helpGoal}”. Choose one example from your results to support that reflection.** Quoted value avoids broken verb interpolation.
- Drain supplied: **You described “{whatDrainsYou}” as taking energy. What conditions make it harder, and what support helps?** Identify this as user-provided context, not a score inference.
- Omitted context: omit the suffix; do not invent role, environment or goal. Escape/encode user input using the existing safe rendering paths.

## Profile labels and replacement summaries

Keep profile keys, labels and dimension mappings unchanged; precede labels with **A working lens:** only when mapping is supported. Final summaries below replace claims of inherent trait or guaranteed performance.

| Key | Label (unchanged) | Summary |
|---|---|---|
| strategic-synthesizer | Strategic Synthesizer | This lens connects pattern-finding with thoughtful advice. Consider when you connected information and helped someone examine a decision. |
| creative-catalyst | Creative Catalyst | This lens connects ideas with expression. Consider when you turned a rough concept into something others could understand or use. |
| execution-builder | Execution Builder | This lens connects progress with follow-through. Consider when you moved a plan forward while keeping commitments clear. |
| trusted-operator | Trusted Operator | This lens connects reliability with improving how work runs. Consider when you made a process steadier or easier to repeat. |
| relational-driver | Relational Driver | This lens connects relationships with action. Consider when you helped people reach agreement and take a practical next step. |
| advisory-anchor | Advisory Anchor | This lens connects thoughtful judgment with relationships. Consider when listening and asking questions helped someone think through a choice. |
| adaptive-integrator | Adaptive Integrator | This lens connects adjustment with process improvement. Consider when you changed an approach to make a difficult situation more workable. |
| systems-improver | Systems Improver | This lens connects pattern-finding with practical improvement. Consider when you spotted friction and simplified the way work was done. |

Do not write a label into the neutral/unmapped state. “Trusted Operator” is a label, not evidence of honesty or trustworthiness; never use these results for screening or credentialing.

## Dimension copy: practical description and team prompt

Use these descriptions in the higher-rated area list. Under Tasks worth reflecting on, use the description as a topic, not an assertion of measured energy. Under team guidance, choose an area together rather than using the first sorted item in tied states.

| ID | Practical description | Team conversation prompt |
|---|---|---|
| strategicInsight | Connecting information and stepping back to see a wider pattern. | Where would time to examine the bigger picture help our work? |
| creativeExpression | Shaping ideas into language, concepts or outputs others can use. | Which upcoming task needs clearer framing or a fresh approach? |
| executionDrive | Turning plans into visible next steps and maintaining momentum. | What outcome could I help move forward, with what support and limits? |
| operationalReliability | Creating consistency and following through on commitments. | Which handoff or routine would benefit from more dependable follow-through? |
| relationalInfluence | Building understanding and finding alignment with other people. | Where could a conversation help people understand one another and agree on a next step? |
| advisoryJudgment | Listening, weighing information and helping examine a decision. | Which decision would benefit from questions and another perspective? |
| adaptiveProblemSolving | Adjusting an approach as circumstances or constraints change. | Where would a small, reversible adjustment help us respond to change? |
| systemsImprovement | Spotting process friction and finding a more workable way to operate. | Which recurring obstacle could we simplify together? |

## Lower self-ratings: no deficit or drain diagnosis

Only when numeric separation exists, introduce: **These areas received relatively lower self-ratings in this reflection. That does not establish a weakness or explain what drains you. Consider your experience, opportunities and support before drawing conclusions.**

For each lower area: **{title}: What experience have you had with this kind of work? Would practice, clearer expectations, support or a different task change how it feels?** Include all members of a tie at the lower-group cutoff if using a limited list. When all equal, omit this panel entirely. Do not retain the existing dimension-to-draining-environment map beneath the new heading; that would preserve an unsupported inference.

## Reflection and next steps — exact copy

Replace the current four inferred statements with:
1. **Choose one higher-rated area. What recent example supports it?**
2. **When did the same approach not help? What did you need instead?**
3. **Which task felt energizing, and which took more effort? Look at the circumstances, not just your score.**
4. **What is one small change you could try, and what would tell you whether it helped?**

Next-step body: **Choose one pattern, one real task and one small experiment. Try it, note what happened, and discuss the example with someone who knows your work. Treat the result as a conversation starter—not a hiring decision, diagnosis or prediction of success.**

Primary self-service action: **Print / save results** → existing `window.print()`; do not promise a generated downloadable report. Optional contact action: **Draft a follow-up email** → existing mailto. Helper: **Opens a draft containing your results in your email app. Review the information before sending. Nothing is sent until you send it.** Remove “Email me my follow-up”, which implies automatic delivery. Do not promise that an email app exists or that delivery succeeded.

## Implementation acceptance — pending, not claimed passed

| Case | Expected rendering |
|---|---|
| All 5s | All eight equal; no unique profile, ordinal top-five or lower/friction group. |
| All 3s | Same tie framing at 50; not “average compared with others”. |
| Complete all 1s | Even ratings at 0 with lowest-response reflection; never “no strengths”. |
| One unique highest | Name only that highest area; support it with a question, not a performance claim. |
| Two top ties | Show both; use a working profile only if mapping/selection is unambiguous under Adam's contract. |
| Three top ties or tie crossing pair cutoff | Show every tied leader; no arbitrary profile/collaboration winner. |
| Unmapped leading pair | Actual pair with neutral heading; no default Strategic Synthesizer. |
| Five-item boundary tied | Include or reveal every equal-rated member; no implied unequal rank. |
| Empty/partial context | No empty cards; only supplied fields personalize; edit remains optional. |
| Missing/invalid answers | Incomplete message; no authoritative completed result. |
| Drain context absent/present | No invented drain; supplied drain explicitly attributed to the user. |
| Narrow mobile, keyboard and print | Complete text, accessible names, tie membership and notices remain available. |
| Follow-up link | User-reviewed mailto draft; no auto-send, no delivery confirmation. |

## Handoff and remaining gates

Maya delivers exact copy and conditions; Cleo implements the component/summary changes and supplies a tested PR/head. Adam reviews readiness, tie membership and fallback decisions without treating this document as scoring code. PR #16 is a review document, not evidence those fixes are already implemented. #5 may reuse the concise interpretation note without duplicating scoring work. No build, browser, accessibility, preview or production acceptance has been performed for this copy. Keep #4 open until implemented behavior is verified. No merge, deployment, outreach or spending is authorized by this handoff.
