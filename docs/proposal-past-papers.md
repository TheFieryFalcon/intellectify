# Past Papers Archive, Year 12 Fog and Year in Review

Status: proposal, from an interview on 13 Dec 2026. When a part is built, its rules move into `docs/SPEC.md` (the source of truth) and are deleted here.

Three features:

1. **Past papers archive** (§1–§8): every ATAR Mathematics Specialist exam since 2020, transcribed with its marking key and tagged by skill. Students mark their own papers part by part, and the site works out their percentage and how they did on every unit, section and skill.
2. **Year groups that move up, and the Year 12 fog** (§9–§10): Year 11s don't see Year 12 on the map until they're in Year 12.
3. **Year in Review** (§11): on the day Year 11s become Year 12s, a full-screen card sums up their Year 11.

---

## 1. Scope

- **Papers:** ATAR Mathematics Specialist written exams from **2020 to 2025**: Section One (calculator-free) and Section Two (calculator-assumed), with SCSA's marking keys. Older papers are left out because students don't use them.
- **Each new year** is added when SCSA publishes its paper and key. The 2026 paper is next.
- **Every question is included**, Unit 4 too. Unit 4 skills (integration, differential equations, statistical inference) have no tutorials or practice questions yet. Their exam parts are tagged to their skills like any other part, and get tutorial and practice links once that content exists.
- **Copyright:** SCSA's papers carry a notice that allows copying for non-commercial use in educational institutions, unchanged, with SCSA acknowledged. Anything wider needs SCSA's written permission. The owner has decided to publish the transcriptions publicly. Every paper page names SCSA as the copyright owner and links SCSA's own PDFs of the paper and key. If SCSA asks, the papers come down.

## 2. Content

One file per course and year: `content/past-papers/<course>/<year>.yaml`, e.g. `content/past-papers/specialist/2024.yaml`.

```yaml
id: specialist.exam.2024
year: 2024
sources:                       # SCSA's own PDFs, linked from the page
  paper: https://...
  key: https://...
sections:
  - id: one
    name: Section One
    calculator: false          # Calculator-free
    readingMinutes: 5
    workingMinutes: 50
    weight: 35                 # % of the exam, from the paper's cover
    points: 52                 # the section's total, from the cover; the build checks the parts add up to it
    questions:
      - number: 1
        stem: "..."            # Markdown and KaTeX, like questions and tutorials
        diagrams: [...]        # SVG, redrawn (below)
        parts:
          - id: a              # "" for a question without parts
            prompt: "..."
            points: 3
            skills: [spec.complex.polar-form]   # every skill the part tests; one or more
            key: |              # SCSA's solution and how its points are given, transcribed
              ...
              ✔ correct modulus (1 point)
            keyNote: "SCSA's key says 3/4; the working gives 4/3."   # only where our check disagrees with SCSA's key
  - id: two
    ...
```

- **Questions keep SCSA's numbering**, continuing from Section One into Section Two as on the paper. Part ids follow the paper: (a), (b), (i), (ii) become `a`, `b`, `b.i`, `b.ii`.
- **Diagrams are redrawn as SVG** in the tutorials' diagram style, with alt text, so they're sharp at any zoom, work in dark mode and can be read by search engines. That includes graphs, vector diagrams and Argand diagrams in the questions, and sketched answers in the key.
- **Transcription and tagging are done by Claude**, with no person reviewing them; the build checks catch mistakes. Tags use the course's skill ids. A part is tagged with every skill it tests, and its points count in full for each of them (§5).
- **Keys:** SCSA's solutions and point allocations are transcribed (ticks and "1 point" lines as on the key). We write nothing of our own except corrections.
- **Errors in SCSA's key:** where checking the key's answer (SymPy, as for questions) disagrees, the corrected answer is shown with a short `keyNote`: "SCSA's key says 3/4; the working gives 4/3." Points stay as SCSA allocated them.

**Build checks:**
- The file name, `id` and `year` agree.
- Section totals match the cover, and the weights add up to 100.
- Every part has points and at least one skill, and every skill exists in the course.
- Part ids are unique and in order.
- Every diagram has alt text.
- Keys contain no `keyNote` without a SymPy disagreement behind it, and no disagreement without a `keyNote`.
- SymPy checks the key's final answers wherever they are expressions or numbers (`pnpm verify`). Unparseable answers are skipped and counted.

The content build writes `past-papers.json` per course (paper list with section totals) and one JSON per paper. Like the worksheets, the pages are built from them at build time.

## 3. Pages and addresses

All public and prerendered (SPEC §16.5b): readable signed out and listed in the sitemap.

| Address | Page |
|---|---|
| `/<course>/past-papers` | The index: every paper and, signed in, the student's results (§5) |
| `/<course>/past-papers/<year>` | One paper: Section One and Section Two on one page |
| `…/<year>#q12`, `#q12b` | A question or part on the paper |

### 3.1 Index
- **Mathematics Specialist Past Papers**, then "6 papers, 2020–2025".
- One row per paper: year, "Section One 52 points, Section Two 98 points", and, signed in, the student's weighted % or "Not marked".
- Signed in, the results table (§5) follows.
- Signed out, **Sign in to save your marks and see your results** sits where the table would be.

### 3.2 A paper
- **Header:** "2024 Mathematics Specialist Exam" as the heading, with "WACE ATAR, Units 3 and 4" and "150 points" above it as labels. Then **Print** and **Mark my paper**, and a line crediting SCSA with links to its PDF paper and key.
- **Two headings, Section One and Section Two.** Under each: "Calculator-free, 5 minutes reading, 50 minutes working, 52 points, 35% of the exam" as labels.
- Each question: its number, the stem and diagrams, then each part with its points at the right ("3 points"), as on the paper.
- **Skill tags are hidden** until mark mode, so reading the paper gives no hints about methods.
- **Print** prints whatever is on screen: the paper alone, or in mark mode the paper with its key. The header buttons and page chrome are hidden, as on the worksheets.

### 3.3 Mark mode (**Mark my paper**)
- Under each part: its skill tags (links to the skill's tutorial, else its practice questions), then the marking key, then a box: "_ / 3".
- Boxes take whole numbers from 0 to the part's points (half points where SCSA's key gives them). Anything else is refused at the box.
- **Running totals** stay at the top while scrolling:
  - "Section One 41 / 52 (79%)"
  - "Section Two 70 / 98 (71%)"
  - "Exam 74%", the weighted percentage (§5).
- **Save.** If some boxes are empty, a dialog asks: "9 parts have no points. Count them as 0, or leave them out?" with **Count as 0**, **Leave out** and **Cancel**. Parts left out count nowhere: not in the paper's %, the sections or the skills. A paper with parts left out says which ("Section One only" when Section Two is entirely empty, otherwise "38 of 61 parts").
- **One record per paper.** It can be edited at any time (**Edit marks**) and has no history. Saving again replaces it.

### 3.4 A marked paper
- Reopening it shows the points beside each part ("2 / 3"), and parts below full points are highlighted, with the section and weighted totals at the top.
- **Edit marks** reopens mark mode with the boxes filled in.

### 3.5 Signed out
- Visitors can read the paper and key, open mark mode, enter points and see the totals at once.
- **Sign in to save and see your strengths and weaknesses** sits beside Save.
- Their points are kept in the browser and saved to the account when they sign in, unless the account already has a record for that paper. In that case the account's record wins and the browser's copy is dropped, so a stale copy never overwrites real data.

## 4. Search

- **Titles:**
  - A paper: "2024 WACE Mathematics Specialist Exam and Marking Key".
  - The index: "WACE Mathematics Specialist Past Papers and Marking Keys, 2020–2025".
- **Descriptions** name the year, ATAR, the sections and their points, and that every question is tagged by skill with its marking key.
- **Structured data:** a `LearningResource` for each paper (`learningResourceType: "Exam"`, `educationalLevel: "Year 12"`, `isAccessibleForFree`, `copyrightHolder`: SCSA), and a `BreadcrumbList`.
- **Visible copy stays plain** (SPEC §16.5b, keywords stay out of the page). Search terms go in titles, descriptions and structured data.
- **Prerendered pages:** the index and every paper, each listed in the sitemap after the practice questions and checked by `check-build.mjs`.
- Canonical addresses have no fragment.

## 5. Results

Built from the student's saved marks across all papers.

**Percentages**
- **A paper's percentage is weighted like SCSA's:** Section One's share of its points × its weight, plus Section Two's × its weight. Weights come from the paper file (35 and 65 on current papers).
  - If one section is entirely left out, the paper's % is that section's %, labeled "Section One only".
  - Parts left out reduce a section's points available, not its earned points.
- **Points for a skill, section or unit:** earned / available over every part tagged with it, across every marked paper. A part tagged with two skills counts in full for both. Skill totals can therefore add up to more than a paper's points; the paper's own % never double counts.
- **Calculator-free and Calculator-assumed:** earned / available over each section across papers.

**The table: Full table, syllabus order**
- At the top, three label rows:
  - "Exam average 71%" (the mean of the marked papers' weighted %)
  - "Calculator-free 78%"
  - "Calculator-assumed 68%"
- Then rows for every unit, section and skill in syllabus order. Each row shows "points earned / available" and %. Skills tested by no marked part show "–".
- **Sorting:** clicking the % header sorts weakest first within the table, clicking again strongest first, and a third click returns to syllabus order.
- **Little evidence:** a skill with under **6 points available** is shown muted with its points ("2 / 2"). It always sorts after the rest, so a single small part never ranks as a strength or weakness.
- **Practice link** on each skill row that has questions: **Practice**, opening Exam revision for that skill:
  - `/<course>/revision/run?mode=exam&scope=skill:<id>&level=easy` under 50%
  - `level=hard` at 50% or more
  - Unit 4 skills have no link until they have questions.

## 6. Where students find it

- **Header:** **Past papers** beside **Tutorials**, signed in and out.
- **Tile above the map:** **Past papers** beside Revision, for **Year 12s only** (§9). It shows "4 of 6 marked" or the exam average.
- **Home page:** What's covered links the index ("…tutorials, practice questions and past papers"), and the footer gets **Past Papers**.
- **Public skill and topic pages:**
  - **Tutorial page foot**, after the buttons and before previous and next: **Past exam questions**, one row per part tagged with the skill, newest first: year, "Question 12(b)" (linking `/<course>/past-papers/2024#q12b`), Calculator-free or Calculator-assumed, and points.
  - **Practice questions page foot**, before the links to more practice questions: the same list.
  - **Topic page:** "3 past exam questions" beside Tutorial and practice questions for each skill, linking the list at the foot of that skill's tutorial (`/<course>/learn/<skill>#past-exam-questions`), or of its practice questions when it has no tutorial.
  - Nothing is added to the signed-in skill page.
- A skill tested by no past question shows none of these.

## 7. Storage

- **Firestore:** `users/{uid}/pastPapers/{course}`, one document per course:

  ```
  {
    papers: {
      "2024": { parts: { "1.a": 3, "12.b": 2 }, updated: <ms> },
      ...
    }
  }
  ```

  The keys are `<question>.<part>`, and only entered parts are stored, so a part left out has no key. The existing rule for `users/{uid}/{collection}` already lets only the student read and write it, so the rules don't change.
- **Results are computed in the browser** from this document and the paper files; nothing is precomputed or stored.
- **Safety:**
  - A failed or partial read never saves over the stored document.
  - Saving one paper writes only that paper's key, with a field update rather than a rewrite of the document.
  - A test covers a failed load followed by a save.
- **Signed out:** `localStorage`, under the same shape, merged on sign-in as in §3.5.

## 8. Out of scope

- Timed exam sittings on screen. Students sit the paper on paper, using the times shown.
- Checking answers automatically.
- θ, XP or achievements from past papers. Self-marked points don't move ratings.
- Methods papers.
- Papers before 2020.
- School trial exams.

---

## 9. Year groups that move up

**Today:** the year group is worked out from where the onboarding mark is from, and never changes.

**New:**
- **Onboarding asks "Which year are you in?"** with **Year 10**, **Year 11** and **Year 12**. It's stored on the account with the school year it applies to: `users/{uid}.yearGroup: { year: 11, schoolYear: 2026 }`. **Settings › General › Year** can correct it.
- **Existing students** keep the year group worked out from their mark, stored once with the current school year. They aren't asked.
- **Moving up:** on the **day after the last school day of the school year** (from `content/calendar/<year>.yaml`, the end of Term 4, about Week 40), Year 10s become Year 11s and Year 11s become Year 12s.
  - It's applied the first time the student opens the app on or after that day. It's worked out from the stored school year, so a student away for months moves up the right number of years.
  - **Year 12s don't change.** They finish school about six weeks earlier, so nothing happens to them that day.
- **Year 10s** are treated as Year 11s wherever a feature has only Year 11 and Year 12 (daily and monthly problems, the fog). Their move to Year 11 has no celebration.

## 10. The Year 12 fog (Year 11s)

- **Year 12 units on the map are silhouettes:** each node is a blank outline with no name, rank or progress, and the units are labeled only "Year 12".
- **Map only.** Tutorials, revision scopes, search and links still reach Year 12 skills for a student who looks for them.
- **Setting:** **Settings › General › Hide Year 12 on the map**, checked by default for Year 10s and Year 11s, with the usual (?) tip. It isn't shown to Year 12s.
- **On moving up,** the fog goes away for good, whatever the setting.

## 11. Year in Review

- **When:** the first time a student who was a **Year 11** opens the app on or after moving up to Year 12. It's full screen, stays until dismissed, and shows once.
- **The card** covers their Year 11 (the school year just ended):
  - **Questions and points:** questions answered, written answers marked, XP earned.
  - **Best skills and ranks:** their three highest-ranked skills, and rank counts ("Gold 4, Silver 9, Bronze 12").
  - **Cards and Axioms:** thinker cards collected and Axioms proven. Hidden when Show rewards is off (SPEC §13).
- **Share** creates a PNG of the card (the system share sheet on phones, a download elsewhere).
- **Kept on the Profile** as "Year 11 in Review", viewable any time.
- **Data:**
  - The year's totals come from what's already stored (history, θ, achievements, the economy).
  - They're computed once, when the card is first shown, and saved with it to `users/{uid}/meta/yearReview-<schoolYear>` so the Profile shows the same numbers later.
  - If the figures can't be read, the card isn't shown or saved, and it's tried again at the next visit. A card is never made from a failed read.

## 12. Open points and risks

- **Copyright:** publishing transcriptions publicly goes past SCSA's notice (§1). It's the owner's decision; the pages credit SCSA, link the originals, and come down on request.
- **Transcription accuracy:** no person reviews it. The build checks cover totals, tags and SymPy-checkable answers, not wording or diagrams. Reports from students (the existing Report button) are the safety net.
- **Self-marking is generous:** the results are only as honest as the student's marking. That is one reason past papers don't move θ.
- **Section weights:** the paper files take the weights from each paper's cover, so a format change in a future year needs no code change.
- **Unit 4:** about half of each paper's points are Unit 4. Results for those skills show without tutorial or practice links until that content exists.
