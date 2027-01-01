# Methods Queue

Scheduled runs write and review the Methods tutorials and questions, then the Chemistry and Physics ones, then play 22 Frontline test games, then keep adding questions to Methods and Specialist. The folder keeps its first name.

| Lane file | Work | Opens |
|---|---|---|
| `unit1.md` to `unit4.md` | Writing: the file's items, top to bottom | now |
| `tier5-y11.md`, `tier5-y12.md` | Writing: make the Tier 5 questions written so far easier, file by file | now |
| `chemistry-unit1.md`, `physics-unit1.md`, then units 2, 3 and 4 in the same order | Writing: Chemistry and Physics, the file's items, top to bottom | now, but take a Methods lane first if one is free and has work |
| `games.md` | Writing: 22 Frontline Campaign test games, 10 with 3 players and 3 each with 4, 5, 6 and 7 | when every item in all twelve unit files is `written` or `skipped`, and every row in the two `tier5` files is `done` |
| `extra-methods.md`, `extra-specialist.md` | Writing: more questions, with no end | when every game in `games.md` is finished or blocked and its Findings are written |
| `review-y11.md` | Review: what `unit1.md` and `unit2.md` mark `written`, oldest first | now |
| `review-y12.md` | Review: the same for `unit3.md` and `unit4.md` | now |
| `review-chemistry.md`, `review-physics.md` | Review: what the Chemistry and Physics unit files mark `written`, oldest first | now |
| `review-extra.md` | Review: the batches in the two extra files, oldest first | now |

A writing run takes the first writing lane that is open, free and has work left; a review run does the same with the review lanes. So several runs can work at once, each in its own lane. A lane edits only its lane file and the content of the item it is working on.

The two extra lanes never run out of work, so between them the order of the table doesn't count: take the free one with fewer batches logged, not Methods first.


## Decided on 2026-12-28

- A Tier 4, Tier 5 or Challenge question may use an idea outside the syllabus if the question explains it. This doesn't cover the topics ruled out below.
- Methods leaves out techniques that Specialist names: related rates, separable differential equations, products to sums, partial fractions, inverse functions, combining reflections. It also leaves out rules like tₙ₊₁ = 0.6tₙ + 10 and equations that turn into quadratics. Loan repayments, regular deposits and f(f(x)) are in.
- Chemistry's limits are in `docs/science-questions.md`.
- Two questions may share a method if the story and the thing to find differ. Ratings stay where the review left them.
- Working each answer out from the stem before opening the solution, with key points for written parts, is enough for a review.
- Frontline: the tie rules, the exact winning turn and the warning about orders that can't work are in SPEC §15.4a. Changes to alerts and empty cities need test games first.
- Values from the SCSA data booklets are in `docs/science-questions.md`. All of them have been checked: Chemistry, and Physics for Years 11 and 12.
- The app shuffles options (SPEC §7), so their order in the file doesn't matter: a review doesn't reorder them. A solution never points at an option by its letter or place, and the content build fails if it does.
- Items left under "Needs the Owner" in a review lane wait for a second solver. A review run does the ones in its lane first, as part of its reviews: solve the question from its stem, fix what is wrong, and take the line out. A review lane with such items has something waiting, even when every skill and quiz in it is logged.

## Every run

1. If the time is 2027-01-05 00:00 UTC or later, end without changing anything.
2. Work on branch `claude/sleepy-ramanujan-if91op`: fetch it by name and check it out. Never push to any other branch. If it is gone or already merged into `main`, end without changing anything.
3. Read `CLAUDE.md`, this file and the lane files of your kind (writing or review).
4. **Claim a lane.** The `Claim:` line in a lane file is `free` or a UTC time. A time under 45 minutes old means another run is working there: try the next lane. Otherwise set it to the current UTC time, commit and push. If that push is rejected, fetch and look again: if another run took the lane, drop your claim commit and try the next lane. If no lane is available, end without changing anything. If a push is refused for lack of access, don't write anything: end and report the exact error.
5. Refresh the claim time with every push.
6. Do up to 10 writing items (skills, quizzes, Challenges, `tier5` files or extra batches), 4 reviews (8 when they are batches of extra questions) or 4 test games, one at a time, finishing each before the next. Pick up a half-done skill first: its status and its files show how far it got.
7. If your lane runs out of work before that, free it and claim another. Otherwise set the claim back to `free` and push, then end.

Push as few times as you can: every push starts a hosting build with a monthly limit. Send a finished skill's tutorial, questions and claim time together, not one by one. The only push without content is the first claim, plus a run's last one:

- After green CI, set the status in the lane file and commit it, but don't push it: it goes up with the next skill, or with the last push.
- Free the claim and log the work in that one last push.
- Fix everything a failed CI run lists in one push, not one push per error.
- After merging the branch, push only if you have work of your own to send.

Before every push, fetch and merge the branch. Never force-push or rebase. Other lanes and the owner's own sessions share it, so leave files outside your lane alone.

After every push that changes content, wait for CI on that commit (`gh api repos/{owner}/{repo}/commits/{sha}/check-runs`) and fix any failure your change caused before moving on. If `main` or another lane broke CI, note it under Needs the Owner and carry on.

Not allowed: pull requests, merges to `main`, deploys, database or other live changes, paid model APIs (`pnpm generate submit`), and changes to code, the curriculum, the spec or the checks. If the content can't pass without one of those, set the skill to `skipped`, write why under Needs the Owner and take the next.

Runs don't stop to ask questions. Take the sensible default, and list anything that is truly the owner's call under Needs the Owner, one line each: skill, question ID if there is one, and the decision needed.

## Scope

Methods content stays at Methods level (SPEC §3). Harder questions get harder through insight and more steps, not Specialist technique. Don't over-cut either. The owner's rulings:

- In: restricted combinations ("Who must or mustn't be chosen"), proving further identities from the angle sum and difference identities, loan repayments and regular deposits (as geometric series), f(f(x)).
- Out: quadratic trigonometric equations, exponential equations that become quadratics, log equations framed as becoming quadratics, a quadratic inside a quadratic, related rates (dA/dt = dA/dr × dr/dt), rules that multiply and add such as tₙ₊₁ = 0.6tₙ + 10.

Settle any other borderline topic yourself, keeping to the syllabus.

## Chemistry and Physics

`docs/science-questions.md` has the owner's rules for wording, organic salts, significant figures, units, written answers and tiers. Read it before every science item; where it differs from this file, it wins. For a science item:

- Read the first questions of the skills marked `tutorial` in the unit 1 files, and their tutorials, as the house style. Keep those questions and add to them.
- "Methods" in the steps below means the lane's course: files go in `content/questions/<course>/unit<n>/` and `content/tutorials/<course>/`.
- A skill's Tier 5s follow the tiers in `docs/science-questions.md`, not `docs/rating-criteria.md` §7.
- A prerequisite's tutorial may not be written yet. Don't link to it: the build rejects a dead link. Explain the idea in a line instead.
- Define a glossary term in the first skill of the course that needs it, unless an earlier-listed skill should own it.
- The curriculum is a draft. If a skill's dot points, subsections or name look wrong, write what you can and say so under Needs the Owner.
- Reviewing: also check each stem for anything a student should already know, for loose terms, for organic salts with the metal first, and that the written share is met. Check every chemical fact, value and formula, not only the arithmetic: SymPy can't see those.

## Writing a skill

1. Read the skill's entry in the curriculum file, the tutorials of its prerequisites, SPEC §3.1, §3.2, §4, §5.6, §7.1, §9, §11.1 and §11.2, `docs/rating-criteria.md`, `packages/content/src/schema.ts` and the rules in `packages/content/src/generate/prompt.ts`. Read one finished Specialist tutorial and question file of a similar kind for the house style.
2. Write the tutorial, using `meth.probability.conditional` as the model, which the owner approved (`content/tutorials/methods/<skill>.md`, `status: draft`). Push it with the questions. If the run has to stop before they are done, push the tutorial alone and set the status to `tutorial`.
3. Write the questions (`content/questions/methods/unit<n>/<section>/<skill name>.yaml`) up to the size minimum: at least 3 at Tier 5 (as hard as a Specialist Tier 4, no harder: `docs/rating-criteria.md` §7), a couple each at Tiers 1 and 2, the rest split between Tiers 3 and 4. Cover every subsection. No monthly problems.
4. **Rate honestly.** The calibration anchors are Specialist ones, and `docs/rating-criteria.md` §7 says how Methods differs at Tier 5. Never round a rating up to fill a tier: write a harder question.
5. **Self-check before pushing.** For each question, cover the solution, solve it from the stem alone, then compare it with the key and the solution. Check that `verify` recomputes the answer rather than returning the key, that the wording has one reading, and that no question repeats another.
6. Push, wait for green CI, then set the status to `written` (it goes up with your next push).

## Easing Tier 5 questions

The owner's rulings (2026-12-22): a Methods Tier 5 is as hard as a Specialist Tier 4, no harder, and **only questions that need it are eased**. Leaving a question alone is the default, and a file with 0 eased is a normal result. How to rate is in `docs/rating-criteria.md` §7. One item is one file.

1. Read a dozen Specialist questions rated 1620 to 1699, with their solutions, from several sections. They are the level.
2. Solve each question rated 1700 or more from its stem, and write down the ideas a student has to see without being told. Then find the closest Specialist question rated 1650 to 1699.
3. Ease it only if it fails one of these tests:
   - **Stacked:** one part needs two or more separate ideas that the question doesn't point to.
   - **Trick:** it rests on a famous puzzle or an olympiad technique that has to be known already.
   - **Beyond the course:** it needs a method Methods doesn't teach and the question doesn't explain.

   None of these is a reason: it's a proof, it uses letters in place of numbers, the algebra is long, the setting is unfamiliar, it has no parts to guide the student, or its rating is high. If you aren't sure, leave it alone.

   Right to leave alone, all restored on 2026-12-22 after being eased for no good reason: `meth.functions.quadratic-equations.all-odd-coefficients`, `meth.functions.hyperbolas-powers.equal-end-pieces`, `meth.functions.quadratic-graphs.integers-forever` and `meth.probability.combinations.every-three-share-a-table`. Each has one idea to find, like most Specialist proofs near 1680. Right to ease: the rows in the two lane files' **Eased** tables. Don't ease a restored question again.
4. Make the smallest change that fixes the test it failed: usually one hint or one middle result. Keep its idea and its ID. The student must still see the main idea alone: if the parts now walk through the solution, you have eased it too far. If the idea itself is too hard, replace the question with a new one and a new ID.
5. Keep it at Tier 5, with ratings in order of difficulty, and update its parts, response skills, rubric, solution and `verify` to match. A skill keeps at least 3 at Tier 5. It must still be harder than every Tier 4 in the file. A question that is too easy for its rating isn't changed here: list it under Needs the Owner.
6. In a Section Challenge, keep the length, the rising order and the single black finale.
7. Add a row to the lane file's **Eased** table for every question changed: its ID, the test it failed and why in a few words, and the closest Specialist question. No row, no change.
8. Self-check, push, wait for green CI, then mark the file `done` with the number eased (it goes up with your next push).
9. When every row is `done`, look for Unit files with Tier 5 questions and no row, and add them.

## Writing a quiz or Challenge

Only after every skill in your unit is written or skipped. Follow the spec's rules for quizzes and Section Challenges and the matching files in `content/questions/specialist/unit<n>/reviews/`, and put them in `content/questions/methods/unit<n>/reviews/`. The questions are new, never copies of practice questions. Rate, self-check, push and mark `written` as for a skill.

## Playing test games

One item is one full game of Frontline Campaign between Sonnet players, one subagent each, run with the harness in `scripts/frontline_arena/` (its README has the steps).

1. Take the first `todo` row in `games.md` and use its seed and player count. Play in a new temp folder and never commit game files.
2. Start every player as a subagent on Sonnet, with the harness's briefs. This is the only work in the queue that uses subagents. You run the game: never play, coach or correct a player. A big game can take over an hour: push a fresh claim time every 30 minutes while one is running.
3. When it ends, read the game log, not just the players' notebooks, and fill in the row: who won, their agenda and how (outright, science or points), the last turn, final scores, tokens used and the one or two things it showed about the rules.
4. A game that crashes or stalls doesn't count. Note why, then replay it once. If it fails again, mark the row `blocked` with the reason and take the next. If the harness is missing or can't run any game, mark every row left `blocked` and say why under Findings, so the extra questions can start.
5. After the last game, write Findings from all the rows, for each player count and overall: wins by type and by agenda (agendas are dealt by seat, so the two can't be told apart, and bigger games repeat some), usual length, how often science won or was stopped, betrayals, runaway leaders, and any rule that looks broken, with the games that show it. Suggest changes there, but don't change the rules, the spec or the scripts.

Games between copies of one model show patterns, not proof, and 3 games at a size are very few. Give counts, and don't claim a balance problem from one or two games.

## Writing extra questions

One item is a batch of 5 new practice questions for one skill.

1. Pick the skill in your course with the fewest questions compared with its size minimum (SPEC §3.2). On a tie, take the one with the oldest batch in your lane file, or none.
2. Read all of the skill's questions, tutorial and lane log first. Every new question needs its own idea or setting: never an old question with new numbers or a new story.
3. Fill what is thin: the tiers and subsections with the fewest questions, mostly Tiers 3 to 5.
4. Append to the skill's question file, self-check as in step 5 of writing a skill, push, wait for green CI, then add a row to your lane file with the question IDs.
5. If you can't find 5 genuinely new ideas, write fewer and add the skill to **Full** in your lane file. Skip Full skills from then on. Quality comes before volume: if every skill is Full, the lane has no work left.

Specialist questions follow the Specialist syllabus and its own scope. Leave existing questions alone; list any error you notice under Needs the Owner.

## Reviewing a skill, quiz, Challenge or extra batch

Come to it as a marker who has never seen it.

1. Solve every question from its stem alone, before opening its solution or key. Take one skill at a time: print only the stems, prompts and one variant's values to a scratch file, write your own working and final answer there for every part (for a proof, the full argument), and only then open the solutions and compare the answer, the solution and the rubric. Reading a solution and agreeing with it doesn't count. If you didn't solve a question this way, don't count it as checked.
2. Read the tutorial as a student meeting the topic for the first time: every claim true, no gap in the reasoning, every term defined, every worked example correct.
3. Check scope (above), WA terminology, ratings against `docs/rating-criteria.md` (for a Tier 5, ease it only by the tests in "Easing Tier 5 questions", and name the test and the closest Specialist question in your row), subsection coverage and repeated questions.
4. Fix clear errors directly. Replace a question that can't be repaired. List judgment calls under Needs the Owner.
5. Push, wait for green CI, then add the skill to the table with counts of what was checked and fixed (it goes up with your next push). Report what you found: a skill with no fixes says 0.
6. When nothing is waiting for review, free the claim and end.
