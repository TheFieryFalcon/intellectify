# Intellectify

The product spec is `docs/SPEC.md`; it is the source of truth. Update it alongside any behavior change.

## Writing (screens, settings, tooltips, emails, content)

- Never use •. Use · only between two separate but related facts about one event that are useful in the same way ("New 2 · Duplicates 1", "Diamond by 72 · Platinum by 9"), and only where both stay on one line. Anything else (a list of rules, a fact and a caveat, different kinds of information) gets a comma, a line break or a short sentence. (· as multiplication in formulas is fine.)
- Keep it short. Say what the student needs to know, not every rule behind it. Outside learning content (explanations, solutions, feedback), copy is a label or one phrase with no full stop, never a string of short sentences ("Moves up at the end of each school year", not "Moves up by itself. It happens at the end of each school year.").
  - Good: "Unlimited attempts, but every part must be right"
  - Bad: "Unlimited attempts · no Give up · θ moves at half speed"
- Leave out anything not directly about the thing described, or that the student will find out anyway: "Shows Lemmas and packs", not "Shows Lemmas and packs, which you earn either way".
- Metadata (counts, dates, statuses, modes) is a bare label, not a sentence (SPEC §16.1).
- Tips, tooltips, answer feedback (checker messages, "Incorrect, 1 attempt left"), errors and empty states are one phrase with no full stop. Full sentences only in tutorials, questions, worked solutions and the marker's comments on written answers (SPEC §16.1). `apps/web/src/lib/copy.test.ts` checks tips and answer feedback.
- American spelling. Say "points", never "marks" (SPEC §16.1, §16.4). Past papers (`content/past-papers/`) are the exception: they keep SCSA's wording and spelling as printed (SPEC §8.7).
- Oxford comma in every list of three or more: "Chemistry, Physics, and Methods", not "Chemistry, Physics and Methods" (SPEC §16.1). Past papers keep SCSA's punctuation.
- WA maths terminology, as the SCSA syllabus and WA textbooks use it: gradient, not slope; auxiliary angle method, not harmonic form; dilation, not stretch (SPEC §3.1).

## Checks

Don't run tests or checks locally before committing or merging. CI runs them.

- Committing to a dev branch: just commit and push.
- Merging a PR: check the state of its CI run on GitHub (`gh api repos/{owner}/{repo}/commits/{sha}/check-runs`) and merge only when it is green.

CI runs `pnpm check`, which runs only what the change needs, from the files changed since the branch's upstream (plus uncommitted ones). The rules are in `scripts/checks-plan.mjs`:

- Questions (`content/questions/`): the content build and SymPy on the changed question files (`pnpm verify <files>`). No tests or type check.
- Other content: the content build; curriculum, cards and economy also run the card checks and the real-content tests.
- Code: the type check and tests of the changed package and of everything that imports it, then the web build if the web app is reached. SymPy only when the code that checks answers changes (`packages/checker`, the content schema, template and verify code, `scripts/verify_*.py`).
- Infrastructure (workflows, hosting config, Firebase rules): no SymPy; hosting config runs the worker checks and the web build.
- Docs: nothing, except `docs/SPEC.md`, whose table of contents is checked.
- A path with no rule runs everything. Add a rule when adding a new kind of file.

`pnpm check --plan` shows the plan without running it; `pnpm check --all` runs everything.
