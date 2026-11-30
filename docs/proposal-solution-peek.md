# Proposal: solution peeking in Custom revision (BUGS.md E8)

Status: **approved and implemented** (`apps/web/src/lib/peeks.svelte.ts`, tests in `peeks.test.ts`).

## The problem

The Questions page (`routes/[course]/questions`, `QuestionList.svelte`) shows the full solution of any
question. A student can read it, then press "Practice this" or start a Custom revision that serves the same
question, and answer it correctly at once. That counts as a normal solve: θ, rank, XP, Lemmas and
achievements all move as if they had worked it out.

The daily already handles this (a4b2504): showing the solution sets the day's record to `revealed`. After
that, answers still count as practice but never as a solve.

## The fix: reuse the daily's "revealed" approach

1. **What gets flagged as seen.**
   - A question whose answers are generated (numeric variants and/or word picks): only **the generation
     that was shown** is flagged, keyed by question ID + variant + word picks. The Questions list always
     shows variant 0 with the first words (`QuestionList.svelte` picks them with `() => 0`), so in practice
     that is the generation that gets flagged. Any other generation of the same question still counts in full.
   - A question with one fixed form, and every written (AI-marked) question: the whole question is flagged.

   The flag is saved as `revealed[key] = timestamp` in the course progress, with the same local-first save
   and the same merge rule as the daily ("solved" beats "revealed" beats nothing). Only the last ~200 entries
   are kept.
2. **A peeked answer counts as practice only.** In `recordResult`, if the served generation (or fixed
   question) is flagged:
   - **θ is left alone:** no update, so rank can't move from it either way;
   - no XP, no Lemmas, and no first-try or achievement credit;
   - the result row says "Solution seen first: counted as practice."

   Written answers get the same rule when the mark arrives, as the daily does today.
3. **The cooling-off period is 7 days.** A flag stops counting 7 days after the peek, or once that
   generation has been answered after the peek, so working through the question again later earns credit
   again.
4. **Revision avoids peeked generations.** When Custom or Exam revision serves a question with a flagged
   generation, it serves a different generation if one exists. A fixed or written question that's flagged
   is skipped while other candidates remain. `pickNext` already prefers unanswered questions, so this is
   one more filter. "Practice this" also serves a fresh generation instead of the one shown.
5. **Say what it does.** In the Questions list the solution stays hidden behind **Show solution**, and only
   that press records the peek (opening a row records nothing). Beside the button, for an unanswered question:
   "Answering this version within 7 days of seeing it counts as practice only."

## Scope and cost

- Touches `QuestionList.svelte`, `lib/record.ts`, `lib/revision.ts`, the practice page's `?q=` serve, the
  progress type and its merge in `lib/profile.svelte.ts`, and the marking hook for written answers. No
  content or server changes.
- The daily: a peeked answer doesn't count as the day's solve or earn its bonus either.
- A written answer's appeal re-mark changes nothing for a peeked answer (θ was never moved).
- Quiz and Challenge questions are in the Questions list too (no "Practice this", but the solution
  shows). Because the check sits in `recordResult`, the same rule covers them with no extra work.
