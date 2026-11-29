# Bug batches

Each batch runs in its own session on its own branch. Fix only your batch.
Before you fix a bug, check that it still happens on this branch (some were seen before a merge).
Run only the unit tests for the packages you touch. Don't launch the app or take screenshots unless the bug is visual and you can't confirm the fix from the code.
Commit once per batch (or once per bug if it's large) and push to your branch. Don't open a pull request.

## A. Saving and the XP economy
1. Lemma saving is broken. Saves should happen immediately in the browser (local-first); every number (XP, lemmas, tries, etc.) must work from the browser copy. Sync to Firebase within a 15-second window. Today's behaviour causes lots of odd glitches.
2. A refresh lost lemmas: +209 earned from solving a proof disappeared.
3. Reloading the page resets a question to 3 tries. Attempts must persist.
4. Cut XP gains and lemma gains to 2/3 of their current values.

## B. AI marking
1. Clicking Marking or Settings while the AI is busy gives Error 500.
2. The user's answer is cut off while the AI is busy.
3. Proof marking is too harsh: it gave 33% because the student didn't show the step a·a − a·b + b·a − b·b = a·a − b·b. Routine algebra like that shouldn't be required.

## C. Math input and keypad
1. In a multi-part question, the caret stays in one part after you click into another part.
2. The double-caret issue is still there.
3. In math expressions, you can't navigate to the blank space.
4. Math expressions can no longer be selected.
5. "Try again" (in the daily and everywhere else) should put the previous answer back so you can add to it.
6. The Basic keypad mode should support the Specialist course: vector, geometry and 2D matrix operations (2×2, 1×2, 2×1 matrices).

## D. Header and popups
1. The level header doesn't tween.
2. The lemma header doesn't tween.
3. The new level tier popup appears briefly, disappears, then reappears after "Next question". It should appear once, when the answer is marked right or wrong.
4. The new level tier popup should mention the free pack.
5. There's a stray "•" in the text that tells you how much XP you got.
6. The lemma symbol is clipped.
7. The multipliers menu is cut off incorrectly.

## E. Small fixes and new pieces
1. The wardrobe preview for items that aren't themes must use the theme equipped for the profile page, not the Archive theme.
2. Practice and Learn have swapped places. The correct order is Practice, then Learn.
3. The settings description is too wordy. Shorten it.
4. In Source credits, remove "Supplied from the project owner" and just show "Unknown". There's no "own work" art in this project, so replace that with "Unknown" too.
5. In Section Challenges, "Question is no longer available" should show as soon as the question loads, not after you try to answer.
6. "Open Another" after opening card packs does nothing.
7. Add a place to see your corollaries.
8. **Proposal only, don't implement:** in customs, you can view a problem's solution and then answer it correctly straight away for credit. Write a short proposed fix to `docs/proposal-solution-peek.md`, commit it, and stop. The owner must approve it first.

## F. Difficulty ratings
1. Most questions are rated too easy. Someone averaging 85% in the real Specialist course (92% on the exam) currently gets an Alcumus-style score in the high 50s to low 60s everywhere. Target: 70–80 for that student. Prefer a single global calibration (in `packages/engine/src/rating.ts` and/or the question ratings in `content/`) over re-rating questions one by one. Add or update a test that pins the target.
2. Combinatorics questions are misrated too. Fix them in the same calibration, with an extra correction for that topic if needed.
