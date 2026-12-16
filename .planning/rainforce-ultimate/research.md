# research.md — evidence ledger (P6 / §6)

Method: inherit the rival's ledger where it is sound (verified as inherited), re-open every load-bearing URL before citing it forward, and add this engagement's own checks. Anti-fabrication rule honored: anything not opened in this session is labeled `UNVERIFIED — access failed on <date>` or `inherited, not re-fetched`.

## A. Re-verified in this engagement (2026-12-16, opened live)

| # | URL | Claim served | Verification |
|---|---|---|---|
| U1 | https://satsuite.collegeboard.org/sat/whats-on-the-test/structure | Digital SAT shape: R&W 64 min (two 32-min modules, 54 questions); Math 70 min (two 35-min modules, 44 questions); total 134 min / 98 questions; 10-min break; module-level adaptivity (module 2 difficulty set by module 1 performance); mostly MCQ plus some student-produced-response Math. | Opened 2026-12-16; page states the table verbatim. Confirms the engine's EXAM_MODULES constants (27/32, 22/35 per module) and the mock design's 98-question full-length frame. |
| U2 | https://satsuite.collegeboard.org/practice/student-question-bank | Student Question Bank: thousands of official practice questions; filterable by assessment, test (R&W/Math), domain, skill, difficulty; requires College Board student account sign-in (My Practice). | Opened 2026-12-16. Confirms the external hard-tier supply channel (logged, never copied) and its access dependency (A5/F4/F5 graceful degradation). |
| U3 | https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail | IELTS overall band = average of the four component bands rounded to the nearest half band; .25 average rounds up to the next half band, .75 rounds up to the next whole band. Listening/Reading: 40 items, converted to bands (illustrative averages: band 7 ≈ 30/40; band 8 ≈ 35/40; Academic Reading band 7 ≈ 30/40, band 8 ≈ 35/40; precise counts vary by test version). Writing criteria: task achievement/response, coherence & cohesion, lexical resource, grammatical range & accuracy; Task 2 weighted more than Task 1. Speaking criteria: fluency & coherence, lexical resource, grammatical range & accuracy, pronunciation; equal weighting. Scores recommended valid 2 years. | Opened 2026-12-16. Supplies the exact overall-band rounding rule for the IELTS byproduct ledger and confirms the criterion sets already encoded in the schema (domain/ielts.ts IELTS_CRITERIA). |

## B. Inherited from the rival ledger (`.planning/rainforce-2.1/research.md`), status per entry

| Inherited # | Source | Status in this engagement |
|---|---|---|
| CB2 (Bluebook practice page) | Bluebook offers preview + official full-length practice; page does not state the number of full-length tests | **Inherited, not re-fetched.** The count remains open (A5); the design degrades gracefully regardless — no citation depends on the count. |
| CB4 (paper practice bundles) | Official nonadaptive paper bundles exist (4–11) | Inherited, not re-fetched. Used only as a labeled fallback concept. |
| CB8 (SAT dates) | Public 2026–27 calendar listed Dec 5 2026 / Mar 6 2027, not the learner-reported date | Inherited, not re-fetched. The current app's own resource note (data/plan.ts `cb-dates`) repeats it; the design treats the date as learner-reported either way. |
| IE1/IE4 (IELTS scoring) | Superseded by U3, which was re-opened directly. | Replaced by direct verification. |
| CB1/CB5/CB6/CB7/CB9 | Superseded or corroborated by U1/U2. | Redundant after re-verification. |

## C. Learning science — inherited, access re-check FAILED

The rival ledger cites six peer-reviewed/IES sources (retrieval practice: Roediger & Karpicke 2006, PMID 16507066; spacing: Cepeda et al. 2008, PMID 19076480; Dunlosky et al. 2013 review, PMID 26173288; interleaving; IES practice guide; learning-vs-performance / desirable difficulties, Soderstrom & Bjork).

- Attempted re-verification 2026-12-16: pubmed.ncbi.nlm.nih.gov returned a cookie wall to the fetch tool for PMID 16507066 and PMID 26173288. **`UNVERIFIED — access failed on 2026-12-16` for all six PMIDs in this session.**
- Consequence per §6: the design cites these mechanisms as *inherited rationale, not re-verified evidence*, and **no load-bearing design decision depends on any effect size**. The mechanisms used (retrieval-based re-quiz, spaced scheduling, interleaved mixed sets, delayed-evidence gates, difficulty honesty) are the same mechanisms the shipped system already encodes (SRS v2, mixed blocks, tribunal design) and the same the rival used conservatively. If the captain wants them re-verified, the implementation stage can re-open them from a browser context that passes the cookie wall.

## D. New checks from this engagement (computed, not fetched)

| # | Item | Method | Result |
|---|---|---|---|
| N1 | Token-palette WCAG contrast | Scripted relative-luminance computation over both themes' token pairs (`/tmp/opencode/rf-contrast.ts`) | Dark theme: all 10 checked pairs ≥ 5.66:1 (AA). Light theme: 9/10 AA; **`--accent` on `--canvas` = 4.40:1 — fails AA for normal text** (passes 3:1 for large text/UI components). Fix specified in ui_spec.md (darkened accent ≥ #3565c0 → 5.14:1). |
| N2 | Content inventories | Scripted import of data modules | 26 topics / 67 questions (9 Hard, all R&W) / 380 vocab / 9 Desmos / 16 resources / IELTS 8-64-17-12-10 — findings.md §3 |
| N3 | Live DB state | Read-only queries on /tmp copy | Pristine instance, day 5/19, zero learner rows — findings.md §4 |

## E. Research-to-decision summary (what the plan actually leans on)

| Decision | Leans on |
|---|---|
| Mock/gate design uses official full-length frame (98 Q / 134 min, module adaptivity) | U1 |
| External hard-tier supply = logged CB Question Bank sessions, never copied items; graceful degradation when unavailable | U2 + F4/F5 |
| IELTS overall band computed with the official .25/.75 rounding rule; self-assessed labeled provisional | U3 |
| Retrieval/spacing/interleaving/desirable-difficulty as loop rationale | Inherited C, labeled unverified-recheck; no effect-size dependency |
| Volume honesty (no blended totals; every number carries n) | Rival ledger discipline (rival_review.md §2.1) + analytics.ts honesty note |