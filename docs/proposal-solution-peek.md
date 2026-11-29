# Proposal: solution peeking in Custom revision (BUGS.md E8)

Status: **proposal only, waiting for the owner's approval.** Nothing here is implemented.

## The problem

The Questions page (`routes/[course]/questions`, `QuestionList.svelte`) shows the full solution of any
question. A student can read it, then press "Practice this" or start a Custom revision that serves the same
question, and answer it correctly at once. That counts as a normal solve: θ, rank, XP, Lemmas and
achievements all move as if they had worked it out.

The daily already handles this (a4b2504): showing the solution sets the day's record to `revealed`. After
that, answers still count as practice but never as a solve.

## Proposed fix: reuse the daily's "revealed" approach, per question

1. **Record the peek.** When a solution is shown for a question the student hasn't answered yet (opening
   it in the Questions list, or any other "show solution before answering"), save
   `revealed[questionId] = timestamp` in the course progress. Same local-first save and the same merge rule
   as the daily ("solved" beats "revealed" beats nothing). Keep only the last ~200 entries.
2. **Make a peeked answer count as practice only.** In `recordResult`, if the question was revealed and
   not answered since:
   - no XP, no Lemmas, and no first-try or achievement credit;
   - θ treats the result as a fail (outcome 0), not a solve, so rank can't climb from it. (A softer option is
     to skip the θ update entirely. Ignoring it is fairer to the student but lets them see the question again
     with no cost.)
   - The result row says "Solution seen first: counted as practice."
   Written answers get the same rule when the mark arrives, as the daily does today.
3. **Clear it after a cooling-off period.** A reveal stops counting after 14 days, or once the question has
   been answered after the reveal. So re-learning a question later is rewarded again.
4. **Keep peeked questions out of the way.** Custom and Exam revision skip revealed questions while other
   candidates remain (`pickNext` already prefers unanswered questions, so this is one more filter).
5. **Say what it does.** Under "Solution" in the Questions list, for an unanswered question, add a note:
   "Answering this soon after counts as practice only." The solution stays one click away, as now.

## Scope and cost

- Touches `QuestionList.svelte`, `lib/record.ts`, `lib/revision.ts`, the progress type and its merge in
  `lib/profile.svelte.ts`, and the daily's marking hook for written answers. No content or server changes.
- Quiz and Challenge questions are in the Questions list too (no "Practice this", but the solution
  shows). Because the check sits in `recordResult`, the same rule covers them with no extra work.

## Questions for the owner

- Should a peeked answer be a fail for θ (proposed) or leave θ alone?
- Is 14 days the right cooling-off period?
