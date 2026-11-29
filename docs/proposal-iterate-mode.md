# Proposal: Iterate Mode (unlimited attempts, no Give up, gentler θ)

Status: **implemented** (SPEC §6.3–6.4). Agreed with the owner in a design interview on 2026-11-29; changes
made while building it are listed under "Changes during implementation" at the end.

Iterate Mode is a per-course setting for students who find the attempt limits stressful. A question is
never lost: there is no **Give up**, attempts are unlimited, and each try is worth a little less. θ moves
more gently both ways (gains at half speed, losses at a quarter), so a hard session can't wreck a skill and a
good one doesn't race ahead.

The interview also settled three changes for **every** student (§9 below): written answers get a second
submission in normal mode, the XP repeat rules take numeric generations into account, and the written-repeat
discount expires after 30 days.

---

## 1. The setting

- **Name:** **Iterate Mode**, like an iterative method: each try gets closer. Chip label: **Iterate**.
- **Scope:** one switch **per enrolled course**. Course enrollment isn't built yet (Specialist is the only
  course), so for now there is one switch, keyed by course id so Methods slots in later.
- **Default:** off.
- **Where it's set:**
  - **Settings › Iterate Mode**: one switch per course. Description, as data rather than a sentence (§16 copy
    rule): "Unlimited attempts · no Give up · θ moves at half speed".
  - **Onboarding**: asked once, after the maths mark and before the tour, default off. It's the same switch,
    so it can be changed later in Settings.
  - It **can't** be switched from the practice screen or the skill page.
- **Saved to the account** (like Shift keys), so it follows the student to every device:
  `users/{uid}.iterate: { [course]: { on: boolean, at: number } }`, where `at` is when it was last changed.
- **Merging** (a new device, or an anonymous account logging in to an existing one, §2.1a): per course, the
  **most recently changed** setting wins (larger `at`). Signing up (linking) keeps the account as it is, so
  nothing merges.
- **Private:** no other student ever sees it. Profiles, leaderboards and the public mirror don't show it, and
  `publicProfiles/{uid}` doesn't carry it.

## 2. Where it applies

| Mode | Iterate Mode applies? |
|---|---|
| Skill practice (§8.1) | **Yes** |
| Shared problems (§16.4c), using the opener's setting for the problem's course | **Yes** |
| Revision (§8.5a) | No: normal rules |
| Section and unit quizzes, Section Challenges (§8.2–8.4) | No: normal rules |
| Daily problem (§8.5) | No: it already has unlimited tries via **Try again**; Give up, credit and K stay as they are |
| Monthly problems (§8.6) | No: already unlimited, milestone-scored |
| Competitive play (§15) | No: always one attempt |

## 3. Locked per question

- The setting is read **when a question is served** and fixed until that question resolves (or expires,
  §7). Changing it in Settings applies from the next question served.
- The rule set travels with the remembered current question (§16.4d) and its saved attempt state
  (`intellectify:attempts:<id>` in `QuestionCard.svelte`), stored as `mode: "iterate" | "normal"`. A reload
  or a return to the skill keeps the question's original mode.
- The question header shows which rules apply (§10).
- The current question and its attempts are kept **in the browser only**, as today, so the lock is per
  browser. Another device serves its own question.

## 4. Auto-marked answers

### 4.1 Attempts and credit
- **Unlimited attempts** per part; **no Give up** button.
- Credit for a solve on attempt *n* follows the tier's normal table (§6.2). Past the table's last entry it
  keeps decaying **×0.9 per attempt**, down to a **floor of 0.2**:

  | Tier | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
  |---|---|---|---|---|---|---|---|---|---|---|---|---|
  | 1–2 | 1.00 | 0.30 | 0.27 | 0.24 | 0.22 | 0.20 | 0.20 | … | | | | |
  | 3 | 1.00 | 0.50 | 0.45 | 0.41 | 0.36 | 0.33 | 0.30 | 0.27 | 0.24 | 0.22 | 0.20 | 0.20 |
  | 4 | 1.00 | 0.70 | 0.49 | 0.44 | 0.40 | 0.36 | 0.32 | 0.29 | 0.26 | 0.23 | 0.21 | 0.20 |
  | 5 | 1.00 | 0.90 | 0.81 | 0.73 | 0.66 | 0.59 | 0.53 | 0.48 | 0.43 | 0.39 | 0.35 | 0.31 |

  `credit(tier, n) = n ≤ len(table) ? table[n−1] : max(0.2, table[last] × 0.9^(n − len(table)))`
- Only the final outcome counts (one θ update per question), as today.
- Multi-part questions: each part has its own tier, attempts and credit, as today (§6.2).

### 4.2 Guessable answer types
- **MCQ:** at most **options − 1** attempts. Choices already tried are greyed out and can't be picked again.
  After options − 1 wrong attempts the part is resolved at the **floor credit (0.2)** and the solution shows.
- **Multi-select:** at most **options − 1** attempts, then resolved at the floor credit (0.2).
- **Feature-entry** (with **None** boxes) and all typed answers: unlimited.

### 4.3 Repeated answers
- An answer **equivalent to an earlier wrong one in the same part** (same checker verdict on the same input,
  or the same MCQ / multi-select choice set) **doesn't use an attempt**. The feedback says **Already tried**.
- This applies in Iterate Mode only; normal mode is unchanged.

## 5. θ: gains at half speed, losses at a quarter

- The update is computed exactly as today (§5.1, part by part with `applyParts`), then scaled by its sign:
  - **Δθ > 0 → × 0.5**
  - **Δθ < 0 → × 0.25**

  i.e. `θ ← clamp(θ + f · K · w · kScale · Σ share·(outcome − P))` with `f = 0.5` if the sum is positive,
  `0.25` if negative.
- The same scaling applies to **every skill the question updates**: primary (w = 1), secondary (w = 0.5) and
  response skills (§5.6).
- **Rank gates are unchanged:** a question counts toward a gate when its outcome is **> 0.6**. In Iterate
  Mode this means:
  - Tiers 1–3: first-try solves only;
  - Tier 4: attempts 1–2;
  - Tier 5: attempts 1–5 (0.656 at attempt 5; attempt 6 is 0.59 and doesn't count).
- Rank floors, buffers and roll-ups are unchanged (§5.4–5.5).
- Selection is unchanged: target **P\* = 0.65** (`CONFIG.targetP`, §5.7). The owner confirmed 0.65; it has
  been the value since the first spec.

## 6. Written (LLM-marked) answers in Iterate Mode

- **Resubmit until it passes** (owner, during implementation): the student can't move on until a proof is
  marked at or above the pass line, **60%**. Below it, the mark and feedback show with one button, **Revise and
  resubmit**: no Keep, no Next, no solution. The proof stays the skill's current question (practice blocks that
  skill; other skills and modes stay open), even after leaving and coming back.
- The first passing mark is **kept automatically**: `outcome = s × credit(tier, n)` with *n* its submission
  number (`credit` as auto-marked Iterate, §4.1). θ, gates, response skills, XP and Lemmas are applied once, then.
- **Free marker: 3 submissions per question per day** (Perth); after that, "More tomorrow, or add your own key".
  With an own key, unlimited. Each resubmission is a new marking job linked to the previous one.
- **No appeals** in Iterate Mode: resubmitting replaces appealing.
- An Iterate mark is never auto-kept. The 7-day expiry (§7) drops a proof with no submission for 7 days: its
  latest job is marked `dropped` and never applied.

## 7. When the student is stuck

There is no Give up and no Skip. Two prompts, each shown **once per question**:

| Tier | Prompt | Auto-marked: after this many wrong attempts on a part | Written: after (if not passed) |
|---|---|---|---|
| 1–3 | **Tutorial**: a line under the feedback, "Stuck? Read the tutorial", with the Tutorial button highlighted (it doesn't open by itself) | 2 (the tier's normal limit) | the 2nd submission's mark |
| 4–5 | **Share**: the Share button highlighted, "Stuck? Ask a friend! Maths isn't done alone." | T4: 3 · T5: 5 (the tier's normal limit) | the 2nd submission's mark |

**Expiry.** An unsolved Iterate question with **no attempt for 7 days** (counting from serve if it was never
tried) is dropped quietly: no θ, XP, Lemma, gate or achievement change. It **stays in the skill's seen list**,
so it isn't served again straight away, and a new question is served. The saved attempt state already lapses
after 7 days (`SAVED_FOR_MS` in `QuestionCard.svelte`). The remembered current question (§16.4d) must lapse
with it in Iterate Mode.

## 8. XP, Lemmas and achievements

- **Auto-marked XP:** the existing `XP.question(tier, outcome)`: `max(3, round(correctXP[tier] × outcome))`,
  fed the Iterate outcome. Effort XP stays fixed at 3 as the floor. (§12.4's table should say "× outcome,
  at least 3" to match the code.)
- **Written XP:** `XP.freeResponse(tier, s × credit(tier, n))` on the kept submission, paid once.
- **Lemmas** follow XP as today (§13.1).
- Repeat rules as in §9.2.
- **Achievements:** Iterate answers feed every achievement normally (first-try means solved on attempt 1, so
  a wrong attempt still breaks first-try streaks), with two exceptions:
  - the **no-give-up streak** (`noGiveUpStreakT3`) is **paused**: an Iterate answer neither extends nor
    breaks it;
  - **Last Gasp** (P23, Tier 5 solved on its 5th and final attempt) can't be earned in Iterate Mode.
- An expired question (§7) is no event at all.

## 9. Changes for every student (agreed in the same interview)

### 9.1 Written answers get a second submission (normal mode)
- **Modes:** skill practice, shared problems, revision, section and unit quizzes, Section Challenges. (The
  daily keeps its unlimited **Try again**; monthly problems keep theirs.)
- **Flow:** as §6. After the first mark: **Revise and resubmit** or **Keep this score**. The second mark is
  kept automatically. The solution stays hidden until a score is kept.
- **Outcome:** `(s ≥ 0.6 ? s : 0) × credit`, where credit is 1 for the first submission and **the tier's
  attempt-2 credit** for the second (T1–2 0.3, T3 0.5, T4 0.7, T5 0.9).
- **Appeals:** one appeal, on the **kept** submission; the re-mark keeps that submission's credit.
- Quiz summaries and Challenge averages fill in from the kept mark; quiz and Challenge achievements wait for
  every answer's kept mark (as they wait for marks today, §8.1a).
- Replaces §6.3's "One attempt, plus an appeal".

### 9.2 XP repeat rules
Replaces §12.4 **Repeats**:

| Repeat | Within 30 days of the last XP for that question | After 30 days |
|---|---|---|
| Auto-marked, **same generation** (same variant and word picks) | 0 | full |
| Auto-marked, **different generation** | **half** | full |
| Written, any generation | **a fifth** | full |

- A question with no variants or word picks has one generation, so every repeat is "same generation".
- Tutorials still pay once.
- `questionXpAt` needs a per-generation key (`<id>#<variant>:<word picks>`) as well as the per-question one
  (`<id>`). Written uses the per-question key with the 30-day window
  (`grantWritten` in `profile.svelte.ts` drops "however long ago").
- An Iterate or normal-mode resubmission is the same answer, not a repeat: XP is paid once, on the kept
  score.

## 10. What the student sees

- **Question header:** an **Iterate** chip. The attempts label reads "Unlimited attempts" (MCQ /
  multi-select: "N attempts", the options − 1 cap). There's no Give up button.
- **Wrong attempt:** the checker's message and the attempt number, e.g. "Not equivalent · Attempt 4". No
  "left" count.
- **Repeated answer:** "Already tried" (no attempt used).
- **Result row:** **not shown** after an Iterate answer (owner's decision during implementation): outcome, θ
  and Δθ, score, rank, XP and Lemmas are all hidden, though still recorded and earned. The question card still
  says "Correct on attempt n", and the solution and Next show as usual.
- **History** (§16.4b): Iterate answers are marked, with a filter (Iterate / normal). The log entry stores
  `mode: "iterate"`, the attempt each part was solved on, and for written answers every submission's job.
- **Settings** and **onboarding** as in §1.
- No marker anywhere another student can see.

## 11. Interactions

- **Solution peeks** (`docs/proposal-solution-peek.md`): a peeked generation counts as practice only, which
  wins over Iterate. θ is untouched, with no XP, Lemmas or achievements, as today.
- **Previous / Next** (§16.4b) and **Back to map** work as today; an unsolved Iterate question stays current
  in its skill until it's solved or expires.
- **Show rewards off** hides the ∴ chip as usual; the Iterate chip still shows.
- **Anonymous limit gate** (§2.1a): unchanged; a new question still checks it.

## 12. Implementation sketch

**Engine (`packages/engine`)**
- `config.ts`: add
  ```ts
  export const ITERATE = { gain: 0.5, loss: 0.25, decay: 0.9, floor: 0.2, freeWrittenSubmissions: 3, expiryDays: 7 } as const;
  export const WRITTEN_SUBMISSIONS = 2; // normal mode
  ```
- `attempts.ts`: `iterateCredit(tier, n)`. `autoMarkedOutcome(tier, attempt, mode = "normal")` uses it in
  Iterate Mode (no RangeError past the normal limit). Add `maxAttempts(tier, mode, answerType, options)`
  (Infinity for typed, options − 1 for choice types) and
  `writtenOutcome(s, tier, submission, mode)`.
- `skill-state.ts`: `applyParts` / `applyOutcome` take an optional `speed: { gain, loss }`
  (default `{1, 1}`), applied to the summed delta by sign before the clamp. `reviseParts` and
  `reviseOutcome` are only reached by normal-mode appeals.
- `level.ts`: repeat rates (`AUTO_NEW_GENERATION_RATE = 0.5`, `WRITTEN_REPEAT_RATE = 0.2`) with the
  30-day window for both.

**Web (`apps/web`)**
- `QuestionCard.svelte`: a `mode` prop. In Iterate: no Give up, unlimited or capped attempts, "Already
  tried", greyed MCQ choices, attempt-number copy, stuck prompts (Tutorial / Share highlight), `mode` saved
  with the attempt state.
- Practice page and shared-problem page: read the course's Iterate setting at serve and pass `mode`. They
  also apply the 7-day expiry to the remembered current question.
- `practice.ts` (`scoreQuestion`, `scoreMarked`), `record.ts`: pass `mode` and the speed through, and log
  `mode` in history.
- `marking.svelte.ts` / marking jobs: submission number, previous job id, a "kept" state; outcomes applied
  on keep; the 3-submission free cap in Iterate and the 2-submission normal limit; appeals only on a kept
  normal-mode job.
- `achievements.ts`: `QuestionEvent.mode`. Skip `noGiveUpStreakT3` and `lastGasp` when it's `"iterate"`.
- `profile.svelte.ts`: the `iterate` setting with a latest-`at` merge; generation-aware `grantQuestion`;
  `grantWritten` with the 30-day window.
- `settings/+page.svelte`, onboarding: the switch.
- History page: the mode filter.
- `firestore.rules`: no change needed: `users/{uid}` has no field allow-list. `iterate` is never written to
  `publicProfiles`.

**SPEC.md sections to update:** §6.1–6.3, §8.1, §12.1 (no-give-up streak, Last Gasp notes), §12.4 (XP table
"× outcome", Repeats), §10.3 (appeals on the kept submission), §16.4 (problem screen), §16.4b (history),
§16.5 (Settings, onboarding), §17.3 (data model), §19 (tuning list).

**Tests**
- Engine: the credit table above, floor and decay; MCQ / multi-select caps; sign-scaled Δθ (positive ×0.5,
  negative ×0.25, zero untouched), including multi-part sums and secondary/response skills; gates at T4
  attempt 2 and T5 attempts 5 / 6; `writtenOutcome` pass line before decay.
- Web: no Give up in Iterate; "Already tried" uses no attempt; the mode is locked through a reload and a
  Settings change; expiry after 7 days of no attempts keeps the id in `seen`; written keep / resubmit / cap /
  key nudge; the repeat XP matrix; achievement exceptions; settings merge by latest `at`.

## 13. Risks and tuning

**θ runs ahead of ability in Iterate Mode.** Every Iterate question ends in a solve worth at least 0.2, and
losses count a quarter, so θ settles above the student's real ability. A simulation (a student whose ability
starts at 1400, selection at P\* = 0.65, retries 10% likelier to succeed than first tries) gave θ − ability:

| Rules | 50 questions | 100 | 200 |
|---|---|---|---|
| Normal mode, ability fixed | +38 | +43 | +45 |
| Iterate (as agreed), ability fixed | +91 | +140 | +169 |
| Normal mode, ability +0.5 per attempt | +37 | +47 | +68 |
| Iterate (as agreed), ability +0.5 per attempt | +70 | +98 | +138 |

The owner's view: Iterate students spend much longer per question and genuinely improve while doing so, and a
skill doesn't hold 200 proofs, so the gap stays small in practice. Agreed as is. Add to §19's tuning list:
- the Iterate factors (gain 0.5, loss 0.25), decay (0.9) and floor (0.2), checked against real Iterate
  students' later first-try rates;
- if θ proves inflated, the first levers are a larger loss factor or a lower floor. Option already
  considered: gains and losses both ×0.5 with no credit past the normal limit, which settles within about
  +50 of normal mode.

**No way out of a hard question.** By design the only exits are solving it, the Tutorial / Share prompts, or
the 7-day expiry. Other skills and modes stay open. Watch for students abandoning a skill.

**Free marking load.** Iterate allows up to 3 free submissions per written question, and normal mode now 2.
Watch the Groq quota and the retry queue (§10.2).

## 14. Decisions log (interview, 2026-11-29)

| Topic | Decision |
|---|---|
| θ slowdown | Scale K by sign: gains ×0.5, losses ×0.25 (first chose ×0.1, then raised to ×0.25 after seeing the simulation) |
| Late credit | Tier table, then ×0.9 per attempt to a floor of 0.2 |
| Stuck exit | No Give up, no Skip; Tutorial prompt (T1–3) / Share prompt (T4–5) at the tier's normal limit; 7-day expiry |
| Guessable types | MCQ and multi-select capped at options − 1, then floor credit; feature-entry unlimited |
| Repeated wrong answer | Free, "Already tried"; tried MCQ choices greyed out |
| Rank gates | Unchanged (outcome > 0.6) |
| Toggling | Locked per question at serve |
| Scope | Per enrolled course; Settings and onboarding; default off; synced; latest change wins on merge |
| Modes | Skill practice and shared problems only |
| Written (Iterate) | Resubmit until it passes (60%); kept automatically at that submission's credit; 3 free submissions per question per day, unlimited with own key; no appeals; skill blocked until it passes or expires (changed during implementation) |
| Written (everyone) | 2 submissions in practice, shared, revision, quizzes, Challenges; second at the tier's attempt-2 credit; one appeal on the kept score |
| XP | `max(3, correctXP × outcome)`, as coded |
| Repeat XP (everyone) | Auto: same generation 0 / new generation ½ within 30 days; written ⅕ within 30 days; full after 30 days |
| Achievements | Pause the no-give-up streak and Last Gasp; everything else normal |
| Visibility | Private; Iterate chip in the question header and result row; history filter |
| Selection target | Unchanged at 0.65 |
| Name | Iterate Mode |

## Changes during implementation

- **No result row in Iterate Mode** (owner, 2026-11-29): the whole row is hidden, not just XP (§10).
- **Written proofs must pass before moving on** (owner, 2026-11-29): no Keep in Iterate Mode; the first mark at
  60% or more is kept automatically; the free cap became 3 per question per day; a proof that hasn't passed
  stays the skill's current question until it passes or the 7-day expiry drops it (§6).
- **One credit for a whole written answer:** a submission covers every part, so all parts and every rubric
  dimension take the credit of the question's headline tier.
- **Undecided written marks are kept 24 hours after they arrive** (normal mode; owner's choice), so an answer the student never comes back to still counts.
  Pressing Next doesn't decide; the mark waits on the marked-answer page (`/{course}/marked/{id}`), where it
  can be kept or revised. Quiz summaries and Challenge averages show **Waiting** (linked there) until then.
- **A failed resubmission** (the question can't be marked) counts as settled: quizzes score it 0, as before.
- **Local mode fix:** the local backend stored the guest's profile under the same key as the profile store's
  local-first copy (`intellectify:profile:<uid>`), so every XP save wiped the saved placement and settings.
  The backend now uses `intellectify:local-profile:<uid>`, copying an old profile across once.
