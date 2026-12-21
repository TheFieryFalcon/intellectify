# Methods Queue

Scheduled runs write the Methods tutorials and questions while the owner is away, 22 to 28 December 2026. Three lanes:

| Lane | Works through | Edits |
|---|---|---|
| Year 11 | `y11.md`, top to bottom | `y11.md` and the content of its own skills |
| Year 12 | `y12.md`, top to bottom | `y12.md` and the content of its own skills |
| Review | skills marked `written` in either file and missing from `review.md`, oldest first | `review.md` and the content of the skill under review |

## Every run

1. If the time is 2026-12-28 00:00 UTC or later, end without changing anything.
2. Work on branch `claude/sleepy-ramanujan-if91op`: fetch it by name and check it out. Never push to any other branch. If it is gone or already merged into `main`, end without changing anything.
3. Read `CLAUDE.md`, this file and your lane's file.
4. **Claim the lane.** The `Claim:` line in your lane's file is `free` or a UTC time. If the time is under 90 minutes old, another run is working: end without changing anything. Otherwise set it to the current UTC time, commit and push. If that push is rejected, fetch, merge and read the claim again.
5. Refresh the claim time with every push.
6. Do up to 4 skills, one at a time, finishing each before the next. Pick up a half-done skill first: its status and its files show how far it got.
7. Set the claim back to `free` and push, then end.

Before every push, fetch and merge the branch. Never force-push or rebase. Other lanes and the owner's own sessions share it, so leave files outside your lane alone.

After every push that changes content, wait for CI on that commit (`gh api repos/{owner}/{repo}/commits/{sha}/check-runs`) and fix any failure your change caused before moving on. If `main` or another lane broke CI, note it under Needs the Owner and carry on.

Not allowed: pull requests, merges to `main`, deploys, database or other live changes, paid model APIs (`pnpm generate submit`), and changes to code, the curriculum, the spec or the checks. If the content can't pass without one of those, set the skill to `skipped`, write why under Needs the Owner and take the next.

Nobody can answer questions during these runs. Take the sensible default, and list anything that is truly the owner's call under Needs the Owner, one line each: skill, question ID if there is one, and the decision needed.

## Scope

Methods content stays at Methods level (SPEC §3). Harder questions get harder through insight and more steps, not Specialist technique. Don't over-cut either. The owner's rulings:

- In: restricted combinations ("Who must or mustn't be chosen"), proving further identities from the angle sum and difference identities.
- Out: quadratic trigonometric equations, exponential equations that become quadratics, log equations framed as becoming quadratics.

Leave out any other borderline topic and list it under Needs the Owner.

## Writing a skill

1. Read the skill's entry in the curriculum file, the tutorials of its prerequisites, SPEC §3.1, §3.2, §4, §5.6, §7.1, §9, §11.1 and §11.2, `docs/rating-criteria.md`, `packages/content/src/schema.ts` and the rules in `packages/content/src/generate/prompt.ts`. Read one finished Specialist tutorial and question file of a similar kind for the house style.
2. Write the tutorial (`content/tutorials/methods/<skill>.md`, `status: draft`), push it and set the status to `tutorial`.
3. Write the questions (`content/questions/methods/unit<n>/<section>/<skill name>.yaml`) up to the size minimum: at least 3 at Tier 5, a couple each at Tiers 1 and 2, the rest split between Tiers 3 and 4. Cover every subsection. No quizzes, Challenges or monthly problems.
4. **Rate honestly.** The scale is shared with Specialist, and the calibration anchors are Specialist ones. Never round a rating up to fill a tier: write a harder question.
5. **Self-check before pushing.** For each question, cover the solution, solve it from the stem alone, then compare it with the key and the solution. Check that `verify` recomputes the answer rather than returning the key, that the wording has one reading, and that no question repeats another.
6. Push, wait for green CI, then set the status to `written`.

## Reviewing a skill

Come to it as a marker who has never seen it.

1. Solve every question from its stem alone, before reading its solution. Compare the answer, the solution and the rubric.
2. Read the tutorial as a student meeting the topic for the first time: every claim true, no gap in the reasoning, every term defined, every worked example correct.
3. Check scope (above), WA terminology, ratings against `docs/rating-criteria.md`, subsection coverage and repeated questions.
4. Fix clear errors directly. Replace a question that can't be repaired. List judgment calls under Needs the Owner.
5. Push, wait for green CI, then add the skill to the table with counts of what was checked and fixed. Report what you found: a skill with no fixes says 0.
6. When no skill is waiting for review, free the claim and end.
