# Bug batches

Each batch runs in its own session on its own branch. Fix only your batch.
Batch A bugs 1–2 and batch E bugs 1 and 6 were seen before a merge, so check those still happen first. Everything else was seen on the current code.
"Where" notes come from a quick read of the current code. They're starting points, not proof.
The owner hand-edited `apps/web/src/lib/mathlive.ts` and two `+page.svelte` files recently (commits 6436679, 68bf54a, 584ffde). Keep those edits.
Run only the unit tests for the packages you touch. Don't launch the app or take screenshots unless the bug is visual and you can't confirm the fix from the code.
Commit once per batch (or once per bug if it's large) and push to your branch. Don't open a pull request.

## A. Saving and the XP economy
1. Lemma saving is broken. Saves should happen immediately in the browser (local-first); every number (XP, lemmas, tries, etc.) must work from the browser copy. Sync to Firebase within a 15-second window. Today's behaviour causes lots of odd glitches.
   Where: `lib/economy.svelte.ts` holds the state and pending increments, then saves through the profile's batched write (`lib/profile.svelte.ts`, `PUBLISH_DELAY_MS = 15_000`). On load it reads only from the backend (`loadEconomy`), with no browser copy. Also `achievements.svelte.ts` (`economyTimer`). Keep the existing never-lower merge (`mergeEconomy`) and the Firestore rule that refuses writes lowering XP.
2. A refresh lost lemmas: +209 earned from solving a proof disappeared. Likely the same cause as bug 1 (a reload inside the 15-second window).
3. Reloading the page resets a question to 3 tries. Attempts must persist (in the same browser copy). The daily now has unlimited tries (629ac3a), so this applies everywhere else.
4. Cut XP gains and lemma gains to 2/3 of their current values. XP: `packages/engine/src/level.ts` (`CORRECT_XP`, `EFFORT_XP`, `freeResponse`, the fixed grants); XP was doubled in 5b17a0c. Lemmas: `packages/engine/src/economy.ts` and `content/economy.yaml`. Update the tests and the spec numbers that pin these.

## B. AI marking
Where: client queue `lib/marking.svelte.ts`, server `netlify/lib/mark.ts` (`/api/mark`), rubrics in `packages/content/src/marking.ts`.
1. Clicking Marking or Settings while the AI is busy gives Error 500.
2. The user's answer is cut off while the AI is busy.
3. Proof marking is too harsh: it gave 33% because the student didn't show the step a·a − a·b + b·a − b·b = a·a − b·b. Routine algebra like that shouldn't be required. Recent commits made the marker "check every line first" (629ac3a) and gave every rubric criterion a "model way" example (938f222); either may be the cause.

## C. Math input and keypad
Where: `lib/components/MathField.svelte`, `MathTextEditor.svelte`, `MathKeypad.svelte`, `lib/keypad.ts`, `lib/mathlive.ts`. Keypad and caret logic changed recently (2db5edf, 04d8413, a250902).
1. In a multi-part question, the caret stays in one part after you click into another part.
2. The double-caret issue is still there.
3. In math expressions, you can't navigate to the blank space.
4. Math expressions can no longer be selected.
5. "Try again" (in the daily and everywhere else) should put the previous answer back so you can add to it.
6. The Basic keypad mode should include vector, geometry and 2D matrix operations (2×2, 1×2, 2×1 matrices), so it covers the Specialist course.

## D. Header and popups
1. The level header doesn't tween.
2. The lemma header doesn't tween. (9d40a22 made the count roll to the right value, but there's still no visible tween.)
3. The new level tier popup appears briefly, disappears, then reappears after "Next question". It should appear once, when the answer is marked right or wrong.
4. The new level tier popup should mention the free pack.
5. The XP line still has a separator dot: `lib/components/ResultRow.svelte:40` renders `+{xp} XP · <lemmas>`. Remove it.
6. The lemma symbol (∴, `lib/components/economy/LemmaAmount.svelte`) is clipped.
7. The multipliers menu is cut off incorrectly. It's the `Sheet` in `lib/components/economy/HubSummary.svelte`.

## E. Small fixes and new pieces
1. The wardrobe preview for items that aren't themes must use the theme equipped for the profile page, not the Archive theme. Where: `lib/components/economy/ShopTab.svelte`, `CosmeticPreview.svelte`, `ProfileEditor.svelte`.
2. Practice and Learn have swapped places. The correct order is Practice, then Learn. Confirmed: `routes/[course]/skill/[skill]/+page.svelte` around lines 126–134 puts Learn first. Check other pages and nav for the same.
3. The settings description is too wordy. Shorten it (`routes/settings/+page.svelte`).
4. In Source credits, remove "Supplied from the project owner" and just show "Unknown". There's no "own work" art in this project, so replace that with "Unknown" too. Where: credit fields in `content/cards/antiquity.yaml` and `golden-age.yaml`, plus wherever the UI or `scripts/` (process_portraits.py, verify_cards.py) produce that wording.
5. In Section Challenges, "Question is no longer available" should show as soon as the question loads, not after you try to answer (`routes/[course]/challenge/[section]/+page.svelte`).
6. "Open Another" after opening card packs does nothing. Where: `lib/components/economy/PacksTab.svelte:71-72` (clears `opening`, then opens one pack in a microtask) and `economy.openPacks`.
7. Add a place to see your corollaries: each one earned, not just the totals the Multipliers sheet shows today (`HubSummary.svelte`).
8. **Proposal only, don't implement:** in customs, you can view a problem's solution and then answer it correctly straight away for credit. The daily already ends the day's chance when you show the solution (a4b2504). Propose how customs should handle this (reuse that approach if it fits), write the proposal to `docs/proposal-solution-peek.md`, commit it, and stop. The owner must approve it first.

## F. Difficulty ratings
1. Most questions are rated too easy. Someone averaging 85% in the real Specialist course (92% on the exam) currently gets an Alcumus-style score in the high 50s to low 60s everywhere. Target: 70–80 for that student. Prefer a single global calibration (in `packages/engine/src/rating.ts` and/or the question ratings in `content/`) over re-rating questions one by one. All 201 proofs were just re-rated on one scale (02fc273); keep that scale consistent with everything else. Add or update a test that pins the target.
2. Combinatorics questions are misrated too. Fix them in the same calibration, with an extra correction for that topic if needed.
