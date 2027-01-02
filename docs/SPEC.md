# Intellectify: Product & Technical Specification

**Status:** Draft v1, produced from a design interview (2026-11-25); revised 2026-11-27
**Scope of v1:** WACE Mathematics Specialist (pilot). Unit 1 is built to full depth first.
**Audience:** small group of self-directed Year 11/12 ATAR students in Western Australia.
**Budget:** zero running cost.

---

## Contents

- [1. Vision](#1-vision)
  - [1.1 Goals](#11-goals)
  - [1.2 Non-goals (for now)](#12-non-goals-for-now)
  - [1.3 Course roadmap](#13-course-roadmap)
- [2. Users](#2-users)
  - [2.1a Trying it anonymously](#21a-trying-it-anonymously)
  - [2.2 Courses and sign-up](#22-courses-and-sign-up)
- [3. Curriculum structure](#3-curriculum-structure)
  - [3.1 Tutorials](#31-tutorials)
  - [3.2 Skill sizes](#32-skill-sizes)
- [4. Difficulty: tiers and question ratings](#4-difficulty-tiers-and-question-ratings)
- [5. Rating and mastery engine (Alcumus-style)](#5-rating-and-mastery-engine-alcumus-style)
  - [5.1 Student ability θ](#51-student-ability-θ)
  - [5.2 Displayed numbers (everything is visible)](#52-displayed-numbers-everything-is-visible)
  - [5.3 Placement](#53-placement)
  - [5.3a Year groups, the Year 12 fog and WACE Rewind](#53a-year-groups-the-year-12-fog-and-wace-rewind)
  - [5.4 Ranks](#54-ranks)
  - [5.5 Roll-up: section, unit, course](#55-roll-up-section-unit-course)
  - [5.6 Response skills](#56-response-skills)
  - [5.7 Question selection](#57-question-selection)
- [6. Answering a question](#6-answering-a-question)
  - [6.1 Flow](#61-flow)
  - [6.2 Attempts and credit (auto-marked)](#62-attempts-and-credit-auto-marked)
  - [6.3 Free-response](#63-free-response)
  - [6.4 Iterate Mode (implemented)](#64-iterate-mode-implemented)
- [7. Answer formats and input](#7-answer-formats-and-input)
  - [7.1 Formats (all required for the Specialist pilot)](#71-formats-all-required-for-the-specialist-pilot)
  - [7.2 Input methods](#72-input-methods)
- [8. Practice and assessment modes](#8-practice-and-assessment-modes)
  - [8.1 Skill practice (core loop)](#81-skill-practice-core-loop)
  - [8.1a Review pools](#81a-review-pools)
  - [8.2 Section quiz](#82-section-quiz)
  - [8.3 Unit quiz](#83-unit-quiz)
  - [8.4 Section Challenge](#84-section-challenge)
  - [8.5 Daily problem](#85-daily-problem)
  - [8.5a Revision](#85a-revision)
  - [8.6 Monthly problems (Tier 6)](#86-monthly-problems-tier-6)
  - [8.7 Past papers](#87-past-papers)
- [9. Answer checking (client-side)](#9-answer-checking-client-side)
  - [9.1 Design: numeric sampling + form rules + typed comparators](#91-design-numeric-sampling--form-rules--typed-comparators)
  - [9.2 Checker spec (per answer)](#92-checker-spec-per-answer)
  - [9.3 Parameterized questions](#93-parameterized-questions)
  - [9.4 Diagrams](#94-diagrams)
  - [9.6 Word variety (implemented)](#96-word-variety-implemented)
- [10. LLM marking (free-response, appeals, monthly problem)](#10-llm-marking-free-response-appeals-monthly-problem)
  - [10.1 Marking request](#101-marking-request)
  - [10.2 Providers and transport](#102-providers-and-transport)
  - [10.3 Appeals](#103-appeals)
  - [10.4 Bring-your-own key](#104-bring-your-own-key)
  - [10.5 Photo answers](#105-photo-answers)
- [11. Content pipeline (offline, owner-run scripts)](#11-content-pipeline-offline-owner-run-scripts)
  - [11.1 Question files](#111-question-files)
  - [11.2 Verification (all must pass before merge)](#112-verification-all-must-pass-before-merge)
  - [11.3 Build](#113-build)
  - [11.4 Error reports (implemented)](#114-error-reports-implemented)
  - [11.5 Batch question generation](#115-batch-question-generation)
- [12. Gamification](#12-gamification)
  - [12.1 Achievements](#121-achievements)
  - [12.2 Leaderboards](#122-leaderboards)
  - [12.2a Bans (implemented)](#122a-bans-implemented)
  - [12.3 Profile page](#123-profile-page)
  - [12.4 Global level](#124-global-level)
- [13. Lemmas, theorems and packs (implemented)](#13-lemmas-theorems-and-packs-implemented)
  - [13.1 Lemmas (∴)](#131-lemmas-)
  - [13.2 Theorems (the upgrade tree)](#132-theorems-the-upgrade-tree)
  - [13.3 Research (passive)](#133-research-passive)
  - [13.4 Conjectures (the long-term Research boost)](#134-conjectures-the-long-term-research-boost)
  - [13.5 Corollaries (free, automatic, permanent)](#135-corollaries-free-automatic-permanent)
  - [13.6 Axioms (milestones)](#136-axioms-milestones)
  - [13.7 Packs and cards](#137-packs-and-cards)
  - [13.8 Cosmetics (Lemma shop)](#138-cosmetics-lemma-shop)
  - [13.9 Titles](#139-titles)
  - [13.10 Storage](#1310-storage)
  - [13.11 Screens, layout and motion](#1311-screens-layout-and-motion)
- [14. Social](#14-social)
  - [14.1 Solution discussions](#141-solution-discussions)
  - [14.2 Moderation](#142-moderation)
- [15. Competitive play (Phase 3)](#15-competitive-play-phase-3)
  - [15.1 Principles](#151-principles)
  - [15.2 Change of State: the map](#152-change-of-state-the-map)
  - [15.3 Change of State: turns](#153-change-of-state-turns)
  - [15.4 Change of State: diplomacy and scoring](#154-change-of-state-diplomacy-and-scoring)
  - [15.4a Change of State Campaign (correspondence)](#154a-change-of-state-campaign-correspondence)
  - [15.4b Change of State: fair play](#154b-change-of-state-fair-play)
  - [15.5 1v1 minigames](#155-1v1-minigames)
  - [15.6 Architecture for competitive play](#156-architecture-for-competitive-play)
  - [15.7 Elo ratings](#157-elo-ratings)
- [16. UI / UX](#16-ui--ux)
  - [16.1 Visual identity](#161-visual-identity)
  - [16.2 Home = the tech tree](#162-home--the-tech-tree)
  - [16.3 Skill page](#163-skill-page)
  - [16.3a Questions page](#163a-questions-page)
  - [16.4 Problem screen](#164-problem-screen)
  - [16.4a Wording: points, not marks](#164a-wording-points-not-marks)
  - [16.4b Answer history and Back](#164b-answer-history-and-back)
  - [16.4c Share a problem](#164c-share-a-problem)
  - [16.4d The current question stays until answered](#164d-the-current-question-stays-until-answered)
  - [16.4e The answer being typed stays until answered](#164e-the-answer-being-typed-stays-until-answered)
  - [16.5 Other screens](#165-other-screens)
  - [16.5a Paper first](#165a-paper-first)
  - [16.5b Home page and search](#165b-home-page-and-search)
  - [16.5c Practice questions (worksheets)](#165c-practice-questions-worksheets)
  - [16.5d Topics](#165d-topics)
  - [16.6 Platform and accessibility](#166-platform-and-accessibility)
- [17. Architecture](#17-architecture)
  - [17.1 Stack](#171-stack)
  - [17.1a Hosting (implemented)](#171a-hosting-implemented)
  - [17.2 Client-side logic](#172-client-side-logic)
  - [17.2a Several devices](#172a-several-devices)
  - [17.3 Firestore data model (sketch)](#173-firestore-data-model-sketch)
  - [17.4 Repository layout](#174-repository-layout)
  - [17.5 Free-tier budget notes](#175-free-tier-budget-notes)
- [18. Phasing](#18-phasing)
- [19. Open questions, risks and decisions](#19-open-questions-risks-and-decisions)

---

## 1. Vision

Intellectify is a mastery-based practice platform for WACE ATAR courses. It combines:

- the **skill tree** of Khan Academy;
- the **adaptive rating/mastery engine** of AoPS Alcumus;
- the **parameterized, CAS-checked questions** of Mathspace.

Questions run from pure retrieval (Tier 1) to problems significantly harder than any WACE exam (Tiers 5–6). Low tiers emphasize **retrieval and application**. High tiers emphasize **creativity, critical thinking and problem solving**.

### 1.1 Goals
- A student can open a course, see every skill as a node in a tech tree, and practice any of them adaptively.
- Ratings are honest. A rank means the student has demonstrated work at that difficulty.
- High-end content is hard and creative, not just longer computations.
- Running cost is $0 (free tiers plus optional bring-your-own LLM key).

### 1.2 Non-goals (for now)
- Teacher/class management, parent views, separate content-author roles.
- Calculator-free vs calculator-assumed exam modeling. A question is flagged `requiresCalculator` only when it genuinely needs one.
- Spaced repetition, rating decay, retention mechanics. Once earned, a rating only changes through further practice.
- Hints. The design follows Alcumus: no hints, and the full worked solution is shown after the question is resolved.
- Recommendations ("what to do next"). The student always chooses.
- Native mobile apps. These come only after all four courses are done (see §18).
- Mathematics Applications. It is not planned.
- Empirical difficulty calibration from attempt data. Question ratings are author-set for now.
- Privacy hardening of LLM calls. Not a concern for the current small, known group; revisit before any wider release.

### 1.3 Course roadmap
1. **Mathematics Specialist**: pilot. Build the framework here.
2. Mathematics Methods.
3. Chemistry, Physics.

---

## 2. Users

| Role | Description |
|---|---|
| Student (only user role) | Signs in, picks a course, practices, competes on leaderboards, posts in discussions. |
| Owner (you) | Authors content offline via scripts and git; holds the server-side API keys; moderates monthly answers through an admin page (§8.6). |
| Moderator (later) | Optional trusted helpers who can verify monthly answers (§8.6). |

Sign-in uses **Google** or **email and password** (Firebase Auth, project `intellectify-4357c`), with password reset by email.

### 2.1a Trying it anonymously
- **Continue anonymously** (Firebase anonymous auth) lets anyone try the site without an account. Anonymous accounts stay off leaderboards; their maths-mark placement is asked once per browser and reused by later anonymous accounts.
- **Limit: 5 questions.** Once an anonymous account has answered 5 questions (resolved in any mode, or written answers submitted for marking), the next question opens a **Keep your progress** dialog that can't be closed: continue with Google, sign up with email, or log in. Pages without a question (the map, leaderboards, tutorials) stay open. The count is kept in the browser as each answer lands, so a reload doesn't reset it.
- **Progress comes along.** Signing up (Google or email) adds the login to the anonymous account, so the account and all its data stay as they are. Logging in to an account that already exists (or choosing a Google account that already has one) merges the anonymous progress into it: per skill, the state with more resolved questions wins; XP and problem counts add up; earned achievements combine; written answers and their marks are copied; the account keeps its own placement, daily record and name. The anonymous account's data is left behind, unused. The page then reloads as the permanent account.
- **Deploy previews have no limit**, for testing (Cloudflare Workers Builds of any branch but `main`; §17.1a).

### 2.2 Courses and sign-up
- **Courses on the site:** every course in `content/curriculum/` is on the site, in the order its `course.yaml` gives (`order`: Specialist 1, Methods 2, Chemistry 3, Physics 4). A course still being written has its map, and students can sign up to it. It goes public at 100 questions: only then is it on the home page (§16.5b) and in the sitemap, with its public pages prerendered and checked.
- **Signing up:** a student is signed up to one or more courses, stored on the profile as `courses` (in sign-up order) with a `defaultCourse`. Students who joined before sign-up existed are in Specialist alone.
- **The default course** opens after sign-in and from the home page, comes first in the header and sets the course leaderboard's first course. Leaving the default course makes the first remaining one the default. A student can't leave their last course.
- **What it changes:** the header links (one per course signed up to, default first), Iterate Mode (one switch per course signed up to, §6.4), the course leaderboard's first course, and the courses WACE Rewind counts (§5.3a). It never locks anything: any course still opens by its address, like prerequisites (§3).
- **Onboarding** asks after the maths mark (§16.5), starting from a guess from where the mark is from: a Specialist mark picks Specialist and Methods (SCSA requires Methods alongside Specialist), a Methods mark picks Methods, a Year 10 mark picks Specialist. The first chosen, in course order, is the default. With one course on the site the step is skipped.
- **Settings › Courses:** a checkbox per course on the site ("No questions yet" beside a course still being written), and **Default course** once more than one is chosen, with a (?) tip: "Opens after you sign in".
- **Claiming an anonymous account** (§2.1a): the account keeps its own courses; one without any takes the anonymous account's.

---

## 3. Curriculum structure

```
Course (e.g. Mathematics Specialist)
 └── Unit (1–4; Units 1–2 = Year 11, Units 3–4 = Year 12)
      └── Section (3 per unit, from the WACE syllabus)
           └── Skill (cluster of related syllabus dot points, ~4–8 per section)
```

- **Skills are clustered dot points.** Each skill lists the syllabus content descriptors it covers, e.g. `["1.1.3", "1.1.4"]`.
- **Subsections (implemented).** Each skill also lists its **subsections**: the specific points it covers, named in words ("Pascal's rule", "Relative velocity"), never by dot-point number. Usually 3–8 per skill, in teaching order, in the curriculum file (`subsections:`). **Every question names exactly one** subsection of its primary skill (`subsection:`); the build rejects a question without one, a name the skill doesn't list, or a subsection named by a number, and warns when a subsection has no practice questions. Subsections are a filter everywhere questions are filtered (§8.5a, §16.3a, §16.4b); they don't affect θ, ranks or selection.
- **Prerequisites form a DAG.** Each skill has a home in the hierarchy but may list prerequisite skills anywhere, **including in other courses**. For example, Specialist integration techniques depend on Methods calculus skills, even before Methods is launched. Prerequisites are **suggestions, not requirements**:
  - They are drawn as edges in the tree and listed on the skill page as "Suggested first".
  - Every skill can be opened and practiced at any time, whatever the student's ranks elsewhere. There are no locks, no gates and no warnings.
  - Unlike the Section Challenge's "Recommended at Gold" notice (§8.4), prerequisites never interrupt starting a skill.
- **Mathematics Specialist sections**, confirmed against the SCSA syllabi. Sources: Year 11 syllabus for teaching from 2026; Year 12 syllabus for teaching from January 2025.

  | Unit | Section (syllabus topic) | Hours | Dot points |
  |---|---|---|---|
  | 1 | 1.1 Geometry: nature of proof; circle properties | 20 | 15 |
  | 1 | 1.2 Combinatorics: permutations, inclusion–exclusion, pigeonhole, combinations | 11 | 9 |
  | 1 | 1.3 Vectors in the plane: representation, algebra, geometric proofs | 24 | 17 |
  | 2 | 2.1 Trigonometry | 16 | 9 |
  | 2 | 2.2 Matrices | 19 | 11 |
  | 2 | 2.3 Real and complex numbers: proof, irrationality, induction, complex numbers | 20 | 16 |
  | 3 | 3.1 Complex numbers | 18 | 15 |
  | 3 | 3.2 Functions and sketching graphs | 16 | 8 |
  | 3 | 3.3 Vectors in three dimensions | 21 | 15 |
  | 4 | 4.1 Integration and applications of integration | 20 | ~7 |
  | 4 | 4.2 Rates of change and differential equations | 20 | ~7 |
  | 4 | 4.3 Statistical inference | 15 | ~7 |

  Dot-point counts for Unit 4 are approximate; they come from text extraction and some dot points contain inline formulas. Skill IDs reference dot-point IDs, e.g. `spec.combinatorics.pigeonhole → ["1.2.6"]`. The draft Specialist tree is in `content/curriculum/specialist/`: 69 skills, 87 suggested-prerequisite edges, and 30 links to Methods dot points.
- **One map per course.** Year 11 and Year 12 form one continuous tree. Year 12 skills take Year 11 skills as suggested prerequisites.
  - Where a later syllabus *reviews* earlier content (e.g. Specialist 3.1.1–3.1.3, "review Cartesian form"), there is no duplicate review skill. The section's `reviewDotPoints` maps those dot points onto the earlier skill, which then serves both years.
  - Every dot point is covered exactly once, by a skill or by a review mapping.

- **Mathematics Methods sections**. Sources: Year 11 syllabus for teaching from 2026; Year 12 syllabus for teaching from 2026 and from 2027.

  | Unit | Section (syllabus topic) | Hours | Dot points |
  |---|---|---|---|
  | 1 | 1.1 Counting and probability | 18 | 15 |
  | 1 | 1.2 Functions and graphs | 22 | 24 |
  | 1 | 1.3 Trigonometric functions | 15 | 16 |
  | 2 | 2.1 Exponential functions | 10 | 7 |
  | 2 | 2.2 Arithmetic and geometric sequences and series | 15 | 9 |
  | 2 | 2.3 Introduction to differential calculus | 30 | 22 |
  | 3 | 3.1 Further differentiation and applications | 20 | 16 |
  | 3 | 3.2 Integrals | 20 | 22 |
  | 3 | 3.3 Discrete random variables | 15 | 16 |
  | 4 | 4.1 The logarithmic function | 18 | 14 |
  | 4 | 4.2 Continuous random variables and the normal distribution | 15 | 7 |
  | 4 | 4.3 Interval estimates for proportions | 22 | 10 |

  The Year 12 Methods syllabi for 2026 and 2027 have **identical unit content**. The 2027 edition is part of the WACE Refreshment and only revises the rationale, aims and General Capabilities, so one curriculum file (`methods/y12-2026.yaml`) serves both.

  The draft Methods tree is in `content/curriculum/methods/`: 79 skills (IDs `meth.<section>.<skill>`), 111 suggested-prerequisite edges, all within Methods. Skills per section: Counting and probability 6, Functions and graphs 8, Trigonometric functions 7, Exponential functions 4, Sequences and series 5, Introduction to differential calculus 9, Further differentiation 9, Integrals 9, Discrete random variables 6, The logarithmic function 8, Continuous random variables 4, Interval estimates 4. Sizes: Small 8, Medium 34, Large 25, Cornerstone 12 (§3.2).
- **Methods stays Methods.** Methods skills, subsections, tutorials and questions use only Methods syllabus content. Harder Methods questions get harder through insight and multi-step reasoning, not Specialist techniques (no integration by substitution beyond f(ax − b), no complex numbers, no proof by induction). The build checks that every link from a Specialist skill to a Methods dot point names a version and dot point that exist.

- **Chemistry sections**. Sources: Year 11 syllabus for teaching from 2026; Year 12 syllabus for teaching from January 2024.

  | Unit | Section | Hours | Dot points |
  |---|---|---|---|
  | 1 | 1.1 Properties and structure of atoms | 15 | 10 |
  | 1 | 1.2 Properties and structure of materials | 25 | 21 |
  | 1 | 1.3 Chemical reactions: reactants, products and energy change | 15 | 6 |
  | 2 | 2.1 Intermolecular forces and gases | 20 | 7 |
  | 2 | 2.2 Aqueous solutions and acidity | 20 | 9 |
  | 2 | 2.3 Rates of chemical reactions | 15 | 6 |
  | 3 | 3.1 Chemical equilibrium systems | 18 | 11 |
  | 3 | 3.2 Acids and bases | 19 | 11 |
  | 3 | 3.3 Oxidation and reduction | 18 | 13 |
  | 4 | 4.1 Properties and structure of organic materials | 30 | 19 |
  | 4 | 4.2 Chemical synthesis | 25 | 11 |

  The draft Chemistry tree is in `content/curriculum/chemistry/`: 74 skills, 102 suggested-prerequisite edges. Skills per section: Properties and structure of atoms 5, Properties and structure of materials 11, Chemical reactions 5, Intermolecular forces and gases 6, Aqueous solutions and acidity 8, Rates of chemical reactions 4, Chemical equilibrium systems 4, Acids and bases 7, Oxidation and reduction 7, Properties and structure of organic materials 11, Chemical synthesis 6. Sizes: Small 13, Medium 37, Large 15, Cornerstone 9 (§3.2).

- **Physics sections**. Sources: Year 11 and Year 12 syllabuses for teaching from 2026.

  | Unit | Section | Hours | Dot points |
  |---|---|---|---|
  | 1 | 1.1 Motion and forces | 33 | 17 |
  | 1 | 1.2 Mechanical and thermal energy | 22 | 11 |
  | 2 | 2.1 Waves | 15 | 6 |
  | 2 | 2.2 Ionizing radiation and nuclear reactions | 22 | 17 |
  | 2 | 2.3 Electrical forces and energy | 18 | 10 |
  | 3 | 3.1 Static equilibrium and circular motion | 20 | 6 |
  | 3 | 3.2 Gravity and motion | 22 | 8 |
  | 3 | 3.3 Special relativity | 13 | 4 |
  | 4 | 4.1 Electromagnetism | 25 | 17 |
  | 4 | 4.2 Particle accelerators and mass-energy | 12 | 5 |
  | 4 | 4.3 Quantum theory and cosmology | 18 | 15 |

  The draft Physics tree is in `content/curriculum/physics/`: 71 skills, 82 suggested-prerequisite edges. Skills per section: Motion and forces 12, Mechanical and thermal energy 8, Waves 5, Ionizing radiation and nuclear reactions 9, Electrical forces and energy 5, Static equilibrium and circular motion 5, Gravity and motion 5, Special relativity 3, Electromagnetism 10, Particle accelerators and mass-energy 3, Quantum theory and cosmology 6. Sizes: Small 11, Medium 32, Large 15, Cornerstone 13 (§3.2).
- **Science syllabuses aren't numbered**, so dot points count the Science Understanding points of a section in printed order, and the hours split each unit's 55 by judgment. Science Inquiry Skills and Science as a Human Endeavour have no skills of their own: questions in the skills they belong to cover them. The exception is Uncertainty in measurements, the first skill in Physics: it has `inquiryPoints` in place of dot points, and its pages show "Science inquiry skills". The rules for writing both courses are in `docs/science-questions.md`.

- The source PDFs live in a gitignored `content/syllabus/` folder. They are SCSA documents, so they aren't committed.
- **One file per syllabus:** `content/curriculum/<course>/<version>.yaml` (e.g. `specialist/y11-2026.yaml`) records its source document, effective date, dot points and skills, and is the source of truth. Skill IDs don't depend on syllabus numbering. Syllabi change rarely and years apart, so each change is handled by hand when it arrives.

### 3.1 Tutorials
Every skill has a tutorial. Together the tutorials do the job of a very good WA community textbook (in the vein of Lucarelli or O.T. Lee): a student who has never met a topic can learn it here, then practice it.

**Public.** Tutorials open without signing in, so anyone can read them and search engines can index them (§16.5b). `/<course>/learn` lists every tutorial by unit and section ("24 tutorials, Years 11 and 12"), with **Start practicing** at the foot when signed out. Signed out, a tutorial's back link goes to that list, prerequisite skills without a tutorial aren't links, **Practice this skill** goes to sign in and then to practice, and there's no XP or report button. Every tutorial links to the previous and next one in map order. Its search description names the course, unit and section, then gives the skill's summary (§16.5b).

**Scope**
- A tutorial covers everything a student needs to reach **low-to-mid Tier 3** (ratings up to about 1480): every dot point the skill covers, including review dot points mapped onto it (§3).
- It stops there. Harder technique and insight are learned through Tier 4–6 problems and their worked solutions, not the tutorial.
- Where the syllabus says "prove", the tutorial includes the proof (or a proof sketch where the full proof is itself an exercise).

**Clear first, then concise.** Write for a student meeting the topic for the first time, with only the suggested-first skills behind them. Clarity wins over brevity: a dense paragraph the student has to decode costs more time than a longer one they can follow.
- Build each idea in steps: say what it is, show *why* it is true (a picture, a counting argument, a derivation), and try it on a small example straight away, before moving on.
- One idea per paragraph. Never pack several results into one sentence. Show the algebra between steps that a student couldn't do in their head.
- Define a term before using it, and say in words what each symbol in a formula stands for.
- Explain notation by what it means or counts, never by restating its own name (not "$\binom{n}{r}$: choosing $r$ to take is the same as choosing $n - r$ to leave").
- No motivation paragraphs, history, filler or recaps; say each thing once.
- Length budget: about **400–1000 words of prose** per tutorial, not counting worked examples, formulas and diagrams. The build warns above 1000 and fails above 1500.
- Use a formula, a table or a diagram where it is clearer than a paragraph, but explain it in words too; it doesn't replace the explanation.
- Don't re-teach a suggested prerequisite. Link to that skill's tutorial instead.
- **No metadata in the body** (§16.1). The tutorial page shows the skill's dot points and prerequisites as a metadata row built from the curriculum; the Markdown starts at "Key ideas". The build rejects anything before it. The body doesn't describe itself or list prerequisites either ("This tutorial uses …"); link an earlier tutorial where its idea is used instead. The build rejects such a sentence.

**Every technical term is explained**
- Each technical term or symbol is defined at first use: **bold** term, then a one-line plain-English definition, plus notation if any (e.g. **permutation**: an ordered arrangement; ${}^nP_r$).
- Terms defined in other skills' tutorials link there instead of being redefined.
- All defined terms feed a course **glossary**. Wherever a glossary term appears in a tutorial, question or solution, hovering or tapping it shows the definition. **Implemented:** the first mention of each term (or its plural) in any rendered text is underlined with a dotted line; hover, tap or keyboard focus shows the term and its definition. In a question or tutorial whose section defines a longer term containing an earlier one, a bare mention means the section's own term: in Matrices, "inverse" shows the definition of *inverse matrix*, not the logic term *inverse*. A student's own written answer gets no hovers.
- Use WA/WACE notation and conventions (cis θ, $\binom{n}{r}$ and ${}^nC_r$, column vectors, i/j/k), matching how exams and markers write.
- Use WA terminology everywhere (tutorials, questions, solutions, titles, skill and subsection names): the words of the SCSA syllabus and of WA textbooks and exams. Gradient, not slope (except where the syllabus says slope field); mean line, not midline; auxiliary angle method, not harmonic form or R-form; dilation, not stretch; angle at the center and angle at the circumference, not central and inscribed angle; stationary point, not critical point; oblique asymptote, not slant; Cartesian form, not rectangular form; modulus of $z$, not absolute value; $\sin^{-1} x$, not arcsin; sine and cosine rules, not law of sines; brackets, not parentheses; trapezium, not trapezoid; maths, not math. American spelling still applies to ordinary words; the content build names British spellings (metres, centre, modelled, -ise verbs) in questions and tutorials, with the fix. Past papers are the exception: they keep SCSA's wording and spelling (§8.7).

**Structure** (fixed headings, so tutorials feel consistent):
1. **Key ideas**: each idea opens with a short bold title ending in a full stop ("**Order matters.** …"), which the page shows as a subheading. Definitions, results and formulas, each stated precisely, with proofs where the syllabus asks for them.
2. **Method**: how to approach the standard question types, as short numbered steps where that helps.
3. **Worked examples**: **one to three**, rising in difficulty from about Tier 1 to low-to-mid Tier 3. Each is set out as numbered steps, saying what is done and why, laid out the way a top WACE answer would be. A worked example must not duplicate a practice question.
4. **Watch out** (optional): at most three common mistakes, one line each.

**Format and behavior**
- One Markdown file per skill: `content/tutorials/<course>/<skillId>.md`, with the same `$…$` LaTeX and declarative diagram specs (§9.4) as questions.
- Front matter records the glossary terms it defines and its review status. Dot points come from the curriculum (above).
- **Lighter to look at, nothing left out.** It stays one scrolling page, like a textbook, not slides: students compare steps and look back at a formula. Ideas have subheadings, and each worked example shows its problem with the steps folded under **Show 4 steps**, so the student can try it first. The panel beside a question does the same.
- Tutorials are free to read at any time and **never affect θ, ranks or gates**.

**Build checks**
- Every skill has a tutorial: a missing one is an error once the skill has practice questions, and a warning before that.
- Each tutorial has 1–3 worked examples and stays within the length budget.
- Glossary terms are defined exactly once across the course.
- A link to a tutorial that isn't written is an error.

---

### 3.2 Skill sizes
Every skill has a **size**, set in the curriculum file. Bigger skills are foundational (many skills build on them), difficult, or heavily examined, so they get more questions and take more to rank up.

| Size | Tree node | Questions (min) | Tier 5 (min) | Extra correct answers per rank gate (§5.4) | θ speed |
|---|---|---|---|---|---|
| Small | small circle | 10 | 3 | +0 | ×1 |
| Medium | circle | 15 | 3 | +0 | ×1 |
| Large | small diamond | 25 | 3 | +1 (not Diamond) | ×0.85 |
| Cornerstone | large diamond | 40 | 3 | +2 (not Diamond) | ×0.7 |

- There is **no maximum**: a skill that deserves more questions gets them.
- "θ speed" scales K in the rating update (§5.1), so θ moves more slowly in bigger skills and each rank takes more questions to earn.
- Size is a judgment call, led by **how often exams test the skill**, then its difficulty. Specialist's Cornerstones: proof methods, permutations, combinations, the scalar product, displacement/force/velocity, converses and circle problems, complex arithmetic and induction. Methods' Cornerstones: conditional probability, solving quadratics and the discriminant, trigonometric equations, stationary points and curve sketching (Year 11), combining the differentiation rules, optimization (Year 12), the fundamental theorem, areas under and between curves, the binomial distribution, calculus with ln, normal probabilities and quantiles, and confidence intervals. Chemistry's: stoichiometry with masses and with solutions, intermolecular forces, Le Châtelier's principle, titrations, galvanic cells, organic reactions, empirical formulas and structures, and limiting reagents. Physics': uniform acceleration, Newton's laws, standing waves, circuits, static equilibrium, circular motion, projectiles, satellites, magnetic force, induction, charges in fields, the photoelectric effect and atomic spectra.
- **First-order foundations that exams rarely test on their own** (counting principles, vectors as directed line segments, component form, logic, matrix arithmetic, 3D vector algebra, …) are **Small**, even though everything builds on them. Their questions stay; only the rank requirements drop.
- The content build warns when a skill with questions is below its size's minimums.
- **Geometry is mostly written proofs.** In every Geometry skill (logic, proof methods and the circle theorems), at least 55% of practice questions are written (rubric-marked, §10). The auto-marked questions stay for quick checks. Written questions name their rubric dimensions as response skills (§5.6): Proof for structure, Reasoning for deductive steps, Clarity and Precision for the write-up.

## 4. Difficulty: tiers and question ratings

Every question has an **author-set rating `d`**: 1000 is incredibly easy, 2000 is the top of first-year university level, and only Tier 6 goes beyond. The tier is derived from the rating using **exam-anchored bands**:

| Tier | Rating band | Character |
|---|---|---|
| Tier 1 | 1000–1249 | Recall: definitions, notation, one-step procedures |
| Tier 2 | 1250–1399 | Apply: routine multi-step application |
| Tier 3 | 1400–1549 | Typical WACE exam question |
| Tier 4 | 1550–1699 | Hardest WACE exam questions |
| Tier 5 | 1700–1999 | Beyond the exam: creative, unfamiliar, synthesis. **Never above first-year undergraduate level.** |
| Tier 6 | 2000+ | Reserved for the **monthly problems** (§8.6). Exceptionally difficult, **up to second-year undergraduate level** in difficulty, but never needing unlearned knowledge (§8.6). |

- **Methods Tier 5 is as hard as Specialist Tier 4.** A Methods question rated 1700–1999 is about as hard as a Specialist question rated 1550–1699: one idea the student has to see, not several stacked together. Tiers 1–4 are read against the Methods exam, and every Tier 4 is easier than the Tier 5s in its skill. In a Methods Section Challenge (§8.4), yellow, red and black problems all stay within Specialist Tier 4, in rising order. So a rating of 1700 or more means different things in the two courses.
- Tiers are displayed as plain numbers ("Tier 1" … "Tier 6").
- **Usual solve time** for a strong student, from reading sample questions and the owner's own times (estimates, not measured; the app records no solve times). Used to size game timers and payouts (§15):

  | Tier | Auto-marked | Written proof |
  |---|---|---|
  | 1 | 10–20 s | n/a |
  | 2 | ~1 min | 2–5 min |
  | 3 | 2–5 min | 5–10 min |
  | 4 | 5–15 min | 15–30 min |
  | 5 | 15–30 min | up to 1 hour or more |
- The rating is estimated when the question is written, and the owner adjusts it during review. **How to rate** (the scale in detail, the method, adjustments, rules and calibration anchors) is in [`docs/rating-criteria.md`](rating-criteria.md).
- **Rating a proof.** Rate by what the proof needs, not by its place in a file or a pool's quota: one taught fact applied directly is Tier 2 (about 1250–1350); chaining two or three taught facts with no construction is Tier 3 (about 1380–1500); needing a construction, a converse, a case split, a contradiction set-up of its own, or an untaught lemma proved on the way is Tier 4 (about 1550–1680); several of those together, or an unfamiliar idea, is Tier 5. A hint or a given fact in the stem lowers the rating, since it removes the step. If honest ratings leave a pool short (a Challenge grade, a quiz pool's tier mix, a skill's Tier 5 count), write harder questions; never raise a rating to fill a quota.
- **Bookwork is rated 100 lower.** A question whose whole task is to reproduce a proof the textbook teaches (a syllabus theorem such as "the perpendicular from the center bisects a chord", or a standard worked proof such as the vector proof of the angle in a semicircle) is rated **100 below** what its difficulty would otherwise be: a student who has studied can recall it. The penalty applies to the question, its parts and its rubric dimensions, and the question is marked `bookwork: true`. A proof of the same result by a different, unfamiliar route (e.g. equal tangents from the tangent–secant theorem) is not bookwork.
- Content mix per skill: at least **10–40 questions** depending on skill size (§3.2), with no maximum. Tiers 1–2 need only a couple of items each, since they are mostly parameterized templates where only the numbers change. The bulk of authored items sit in **Tiers 3–5**. A parameterized template counts as one item.

---

## 5. Rating and mastery engine (Alcumus-style)

### 5.1 Student ability θ
- Each student has an ability **θ per skill**, on the same 1000–2000 scale as that course's questions. θ may go outside the scale; clamp it to [800, 2300].
- Probability of a correct answer: `P(correct) = 1 / (1 + exp(-(θ − d) / S))`, with `S = 100` (tunable).
- Update after a question resolves: `θ ← θ + K · w · (outcome − P)`
  - `outcome ∈ [0, 1]` (§6.2 credit rules)
  - `K = 32` × the skill-size speed (§3.2); tunable, and constant over time, so there is no provisional fast-moving phase
  - `w` = skill weight: 1.0 for the primary skill, 0.5 for secondary skills on cross-skill problems

### 5.2 Displayed numbers (everything is visible)
- **Score (0–100)**, the Alcumus-style headline number: `round(100 · P(correct on a reference question of rating 1425))`. It is anchored to a fixed reference in low Tier 3 (a typical exam question), so it stays stable as content is added. The reference rating is configurable. **Calibration:** a student averaging 85% in the real Specialist course (about 92% on the exam) settles around θ 1530–1550 on these ratings and should score **70–80**; the anchor is set for that (it was 1500, which gave that student high 50s to low 60s). Question ratings and tiers are unchanged by it.
- **Raw θ** is shown next to the score.
- **Question rating `d`** and tier are shown on every question.
- **Δθ** is shown after every answer, e.g. "+14 → 1523".

### 5.3 Placement
- **Onboarding** asks once for the student's **most recent maths mark** (0–100%) and **where it is from**: Year 10, Year 11 Methods, Year 11 Specialist, Year 12 Methods or Year 12 Specialist. That sets a starting tier **per course**.
- Methods questions sit **a tier below** Specialist ones, so **Methods always starts one tier above Specialist** (capped at Tier 5).

  | Mark | Specialist or Year 10 mark → Specialist | Methods mark → Methods |
  |---|---|---|
  | under 40% | Tier 1 | Tier 1 |
  | 40–59% | Tier 2 | Tier 2 |
  | 60–74% | Tier 3 | Tier 3 |
  | 75–89% | Tier 4 | Tier 4 |
  | 90–100% | Tier 4 | Tier 5 |

  The other course follows from the one-tier shift (e.g. a 95% Methods mark: Methods Tier 5, Specialist Tier 4). A **Year 10** mark starts **one tier lower** (never below Tier 1).
- **Chemistry and Physics** start at Tier 3: a maths mark says little about them, and θ moves quickly at first.
- On first opening a skill, θ is set to the **floor of the starting tier's band** (e.g. Tier 4 → 1550) and then updates at normal speed. There is no per-skill tier chooser.
- At any time the student can **drop a tier**. This is a **non-destructive selection shift**: θ, rank and gates are untouched, and question selection (§5.7) targets the tier below the one θ currently sits in. The student can switch it off at any time. θ keeps updating normally, and easier questions naturally give smaller gains.
- Placement sets θ only. **Gate counts start at zero**, so placement alone never grants a rank.
- Onboarding also asks the student's **Year** (§5.3a).

### 5.3a Year groups, the Year 12 fog and WACE Rewind
**Year groups**
- Stored on the profile with the school year they apply to: `yearGroup: { year: 10 | 11 | 12, schoolYear, start }`. `start` is the student's questions answered and XP when it was stored (for WACE Rewind).
- **Onboarding** asks **Year 10**, **Year 11** or **Year 12**. **Settings › General › Year** corrects it (tip: "Moves up at the end of each school year").
- **Students who joined before this** aren't asked: their year comes from where their onboarding mark is from (Year 12 marks: Year 12, else Year 11), for the school year they joined in.
- **Moving up:** a school year ends on the last day of Term 4 in `content/calendar/<year>.yaml` (about Week 40; without a calendar file, the Friday of Term 4's last week). From the next day, Year 10s become Year 11s and Year 11s become Year 12s. It's applied the first time the student opens the app after that, counted from the stored school year, so a student away for a year moves up the right number of years. A clock set back never moves anyone down.
- **Year 12s don't change.** They finish school weeks earlier, so nothing happens to them that day.
- **Year 10s count as Year 11s** wherever a feature has only Year 11 and Year 12: daily and monthly problems (§8.5, §8.6), the fog. Moving from Year 10 to Year 11 has no celebration.

**The Year 12 fog**
- For Year 10s and Year 11s, Year 12 units on their own map are **silhouettes**: blank outlines with no names, ranks or progress, under the heading "Year 12".
- **Map only.** Tutorials, revision, search and links still reach Year 12 skills.
- **Settings › General › Hide Year 12 on the map**, on by default, with a (?) tip: "Year 12 units show as blank outlines". Not shown to Year 12s. The fog lifts for good on moving up to Year 12.

**WACE Rewind**
- **When:** the first time a student who was a **Year 11** opens the app after moving up to Year 12. Full screen, shown once (a celebration, §13.11).
- **WACE Rewind**, labeled "Year 11, 2026", covers the school year just ended:
  - Questions answered, written answers marked, XP.
  - Best skills (the three highest ranked) and rank counts ("Gold 4, Silver 9, Bronze 12").
  - Thinker cards and Axioms, hidden when Show rewards is off (§13).
- **Share** makes a picture of the card (the share sheet on phones, a download elsewhere).
- **The Profile keeps it** under the heading WACE Rewind.
- **Data:** questions and XP are the change in the profile's totals since the year group was stored (a student who joined before that school year sees "Since you joined"). Written answers are the marked jobs created in that school year, from the latest 100 ("100+" when capped). Ranks, cards and Axioms are as they stand on the day. It's worked out once and saved on the profile (`yearReviews`), so the Profile shows the same numbers later. If any read fails, nothing is shown or saved, and it's tried again next visit.

### 5.4 Ranks
Ranks per skill: **Unranked → Bronze → Silver → Gold → Platinum → Diamond**. **Diamond = "Mastered".**

| Rank | Requires θ ≥ | AND gate (Small/Medium skill) |
|---|---|---|
| Bronze | 1000 | ≥ 3 correct at Tier 1 or higher |
| Silver | 1250 | ≥ 3 correct at Tier 2 or higher |
| Gold | 1400 | ≥ 3 correct at Tier 3 or higher |
| Platinum | 1550 | ≥ 3 correct at Tier 4 or higher |
| Diamond | 1700 | ≥ 3 correct at Tier 5 or higher |

- Rank floors match the tier floors (§4).
- **Skill size adds to every gate except Diamond's** (§3.2): +1 for Large skills and +2 for Cornerstone skills. Diamond needs 3 correct at Tier 5 in every skill, so a skill's minimum of 3 Tier 5 questions is always enough to reach it. Response skills use the Small/Medium numbers.
- **Ranks are earned in order:** rank *k* also needs every lower rank's floor and gate.

- **Correct** (for gates) means a resolved question with **outcome > 0.6**. Some consequences:
  - First-try answers always count.
  - Later attempts count only where their credit exceeds 0.6: Tier 4 attempt 2 (0.7) and Tier 5 attempts 2–5 (0.9 down to 0.656). They don't count at Tiers 1–3 (0.3, 0.5).
  - Free-response counts with a rubric score above 60%.
  - Harder solves satisfy lower gates.
- **Every problem contributes**: single-skill practice, quizzes, section challenges, daily and monthly problems, and cross-skill problems all update θ and gate counts. For cross-skill problems this applies to every tagged skill.
- **Buffer zone (hysteresis):** a student earns rank k when both conditions first hold. They lose it only when θ drops below `floor_k − buffer_k`. Gate counts never decrease.
  - The buffer varies by rank, sized to the band below, and is **not displayed** to students. Starting values (tunable): Bronze 25, Silver 50, Gold 45, Platinum 35, Diamond 30.

### 5.5 Roll-up: section, unit, course
- **Section θ** = weighted average of its *started* skills' θ (weight = number of dot points in the skill, including review dot points it covers). Unstarted skills don't enter the average but count as Unranked for the cap below.
- **Section rank** = the rank implied by section θ, **capped at one rank above the lowest skill rank** in the section. Example: one Silver skill caps the section at Gold. The same buffer rule applies.
- Units roll up from sections, and the course rolls up from units, using the same rule.

### 5.6 Response skills
Alongside content skills, every student has **response skills**, each with its own θ and Bronze→Diamond rank (same rules as §5.4):

`Calculation`, `Reasoning`, `Reading & interpretation`, `Proof`, `Clarity of expression`, `Precision of language`, `Synthesis` (list is configurable)

**Tagging rules** (the content build enforces the first four):

| Response skill | Tag when the question… |
|---|---|
| Every question | has at least one response skill |
| Calculation | has a computed answer (anything but MCQ, multi-select, a chemical formula or a chemical equation) |
| Synthesis | is cross-skill (has secondary skills), or combines several results at Tier 4–5 |
| Rubric dimensions | each rubric criterion's dimension is also listed in `responseSkills` |
| Reasoning | needs a chain of deductions: choosing which result applies and justifying each step (angle chasing with reasons, case analysis, complements, logical deduction) |
| Proof | asks for a written proof; rubric criteria on proof *structure* (the setup, the assumption, the contradiction or contrapositive, a case split that covers every case, the conclusion) |
| Reading | turns words, a diagram or notation into mathematics |
| Clarity, Precision | grades how the answer is written (rubric only) |

In a rubric, a deductive step ("so ∠XAC = ∠XDB") is a Reasoning criterion, and the structure of the proof is a Proof criterion. A "prove that" question always keeps at least one Proof criterion: the step that completes the argument.

- **Auto-marked questions** carry a coarse difficulty per response skill they exercise, e.g. `{calculation: 1500, reading: 1300}`. A tier-level value is fine. The question's outcome updates each listed response skill against that difficulty.
- **Free-response questions** use **rubric dimensions** that map to response skills. Each dimension is scored separately and updates its response skill using that dimension's score as the outcome.
- Response-skill gates use the tier of the response-skill difficulty, not the question's content tier.

### 5.7 Question selection
- Target success probability **P\* ≈ 0.65**, the Alcumus-like "edge of ability" (tunable). The ideal rating is `d* = θ − S·ln(P*/(1−P*))`.
- Choose from the skill's pool by closeness to `d*`, with a soft weighting so sessions vary.
- **No repeats near the student's level (implemented):** while any unseen question lies within **±150** of `d*` (`noRepeatBand`), only unseen questions in that band are served. Once the band is used up, repeats are allowed, avoiding the last 20 questions; a repeat near `d*` is preferred over a new question far from it. A repeat comes with a freshly picked variant and words (§9.3, §9.6), so it rarely reads the same.
- "Seen" means answered (the last 200 per skill are stored), plus written answers still waiting in the marking queue.
- **Drop a tier** (§5.3) shifts `d*` down into the band one tier below θ's current band.

---

## 6. Answering a question

### 6.1 Flow
1. The question renders: KaTeX for text and math, plus any diagram (§9.4). Tier, rating and the `requiresCalculator` flag are shown.
2. The student answers via the math keyboard, stylus, MCQ, feature-entry or free-response.
3. Auto-marked answers are checked **client-side, instantly**. Free-response answers go to LLM marking (§10).
4. If wrong and attempts remain, the student sees "Incorrect, N attempts left". No hints are given.
5. Once resolved (correct, out of attempts, or **Give up**, which gives outcome 0), the student sees (Iterate Mode differs, §6.4):
   - the **full worked solution**;
   - Δθ, the new score, any rank change and achievements earned;
   - **Report error** (§11.4), which is also there before resolving.

### 6.2 Attempts and credit (auto-marked)
Only the **final outcome** counts, so there is one θ update per question. Wrong attempts before a success don't update θ.

| Tier | Attempts | Credit by attempt that succeeds |
|---|---|---|
| 1–2 | 2 | 1.0, 0.3 |
| 3 | 2 | 1.0, 0.5 |
| 4 | 3 | 1.0, 0.7, 0.49 (geometric ×0.7) |
| 5 | 5 | 1.0, 0.9, 0.81, 0.729, 0.656 (geometric ×0.9) |
| 6 | Unlimited | No penalty for wrong answers (milestone scoring, §8.6) |

**Multi-part questions:** ratings are **per part**. A part may have its own `rating`; parts without one use the question's. The question's rating is always its **hardest part's** (the build enforces this), so adding an easy part never lowers it. Selection, tier labels and Challenge grades use that headline rating.
- Each part has its own tier, so its own attempts and attempt credit.
- θ updates part by part, all from the same starting θ: Δθ = K·Σ (marks share) × (part outcome − P(correct at that part's rating)). With one part, or parts sharing one rating, this is exactly the single update.
- Each part counts toward the rank gate at its own tier.
- The question's overall outcome (shown, and used for response skills and XP) is the mark-weighted mean of the part outcomes.
- Written parts are scored the same way: the marker returns each part's score, and appeals revise part by part.

### 6.3 Free-response
- **Auto-checked parts beside written ones (implemented).** A question can mix the two ("(a) Calculate … (b) Hence explain …"). All its parts show on one card, in order, and are submitted together. The auto-checked parts are checked when the mark arrives, all or nothing for each part's points, and show as **answer** rows beside the rubric's criteria, with the checker's message ("Check the units"). They count toward the score, θ and the pass line like any other part, and can be revised with the rest. The marker sees them as context, so a written part that builds on a wrong answer still earns follow-through.
- **Two submissions (implemented)** in practice, shared problems, revision, quizzes and Section Challenges, in case a step was forgotten. A full mark (100%) is kept automatically, since there's nothing to revise. Otherwise, after the first mark the student chooses **Revise and resubmit** (the answer comes back to edit) or **Keep this score**; the second mark is kept automatically. An undecided first mark is kept automatically 24 hours after it arrives. The worked solution stays hidden until a score is kept. The daily keeps its own unlimited **Try again** (§8.5).
- Outcome: the pass line on the raw rubric score `s`, then the kept submission's credit: `outcome = (s ≥ 0.6 ? s : 0) × credit`. Credit is 1 for the first submission and **the tier's attempt-2 credit** for the second (T1–2 0.3, T3 0.5, T4 0.7, T5 0.9). One submission covers the whole answer, so every part (and every rubric dimension's response skill) takes the same credit; θ, XP, Lemmas and achievements are applied once, when the score is kept. A second submission is never first-try.
- One **appeal** (§10.3), on the kept submission; the re-mark keeps that submission's credit.
- Quiz summaries and Challenge averages fill in from kept marks; while a mark waits to be kept they show **Waiting**, linked to `/{course}/marked`, where each answer's latest submission can be kept or revised.

### 6.4 Iterate Mode (implemented)
A per-course setting for students who find attempt limits stressful (full rules and rationale: `docs/proposal-iterate-mode.md`).
- **Where:** skill practice and shared problems only. Revision, quizzes, Challenges, the daily, monthly problems and competitive play keep their own rules.
- **Setting:** **Settings › General › Iterate Mode (Specialist)**, one checkbox per course signed up to (§2.2), default off, and asked once in onboarding (for every course chosen there). Both describe it as "Unlimited attempts, but every part must be right" (in Settings, in the checkbox's (?) tip). Saved to the account (`users/{uid}.iterate: {[course]: {on, at}}`); the most recently changed wins when copies merge. Private: never on the public mirror.
- **Locked per question:** read when a question is served and kept with the remembered current question (§16.4d) until it's answered. A change applies from the next question.
- **Auto-marked:** no **Give up**; unlimited attempts per part. Credit follows the tier's table (§6.2), then keeps falling ×0.9 per attempt to a floor of 0.2. MCQ and multi-select get at most options − 1 attempts, then resolve at the floor (tried MCQ choices are greyed out). An answer the same as an earlier wrong one in that part says **Already tried** and uses no attempt. Wrong attempts say the checker's message and the attempt number ("Not correct. Attempt 4").
- **θ:** the update is computed as usual, then scaled by its sign: **gains × 0.5, losses × 0.25**, for every skill the question touches (primary, secondary, response skills). Rank gates are unchanged (outcome > 0.6), so Tiers 1–3 count only first-try solves, Tier 4 attempts 1–2 and Tier 5 attempts 1–5. Selection is unchanged.
- **Written: resubmit until it passes.** A proof must reach the pass line (**60%**) before the student can move on: below it, the mark and feedback show with only **Revise and resubmit** (no Keep, no Next, no solution), and the proof stays the skill's current question, even after leaving and coming back. The first passing mark is kept automatically, at that submission's credit (the same credit function as auto-marked Iterate). Free marking allows **3 submissions per question per day** (Perth); after that, "More tomorrow, or add your own key" (own key: unlimited). **No appeals**: resubmitting replaces them. Undecided Iterate marks are never auto-kept; the 7-day expiry below drops the proof instead (counting from the latest submission).
- **Stuck prompts, once per question:** at the tier's normal attempt limit (written: with the second mark, if it didn't pass), Tier ≤ 3 shows "Stuck? Read the tutorial" and highlights **Tutorial**; Tier ≥ 4 shows "Stuck? Ask a friend! Maths isn't done alone." and highlights **Share**. There is no Skip: an Iterate question with no attempt (or written submission) for **7 days** is dropped (no θ, XP or achievement change; it stays in the skill's seen list) and a new one is served.
- **What shows:** an **Iterate** chip in the question header ("Unlimited attempts", or "N attempts" for choice types). **No result row** after an Iterate answer (outcome, θ, score, rank, XP and Lemmas are all hidden, though they're still recorded and earned); the worked solution and Next show as usual. History marks Iterate answers and can filter by them.
- **XP and achievements:** XP is `max(3, correct XP × outcome)` as usual. Iterate answers pause the no-give-up streak (D19: neither extend nor break it) and can't earn Last Gasp (P23); everything else counts normally.

---

## 7. Answer formats and input

### 7.1 Formats (all required for the Specialist pilot)
| Format | Checking |
|---|---|
| Numeric | An exact form, an exact decimal as it is (7.6, not 7.60), or a value that needs rounding rounded to exactly the WACE places: 2 by default, 4 for probabilities, 3 for regression, money always 2 ($12.50, $12.00), or the places the question names. A question can instead require significant figures or an exact form. Measured quantities can require a unit (§9.2) |
| Expression | Symbolic equivalence by numeric sampling plus form rules (§9) |
| Complex number | Value equivalence plus required form (Cartesian / polar / exponential); polar and exponential answers need r > 0 and the principal argument, −π < θ ≤ π |
| Vector / matrix | Componentwise expression checks |
| Set / list | Order-insensitive (set) or ordered (list), element by element; elements are expressions, equations or points. Answers are separated by commas, and the line under the box says so ("Every answer, separated by commas"; for a list, "Every answer in order, separated by commas") |
| Interval | A set of reals in interval notation ((−∞, 2] ∪ (3, 5), ℝ, ∅) or as inequalities in one variable (x ≤ 2 or 3 < x < 5); pieces are merged, so equal sets match; a question can require one notation |
| Equation | Equivalence up to rearrangement or scaling |
| MCQ / multi-select | Exact set match. Options are always shuffled, whatever order the question file lists them in: a question's order stays over a reload and is new the next day, parts with the same options share an order, and pages to read (worksheets, a shared problem signed out) have one fixed shuffled order. So a solution never points at an option by its letter or place ("option b", "the first statement"); the content build checks this |
| Feature-entry | Graphical answers expressed as features: one labeled box per feature (asymptote equations, intercepts, turning points, locus equations), each a set of equations, points or values in any order, with **None** for a feature the graph doesn't have. All must be right; after the part ends, each box shows right or wrong |
| Multi-part | (a)(b)(c) composed of the above, or mixed with written parts (§6.3) |
| Quantity | Science: a decimal or scientific notation with significant figures and any equivalent unit (§9.2) |
| Chemical formula | Typed as text (`Fe^3+`, `CuSO4·5H2O`) with a typeset preview. The atoms, charge and the order they are written in must match |
| Chemical equation | Typed as text (`2H2 + O2 -> 2H2O`): the right species, balanced in atoms and charge, in the lowest whole numbers, in any order. State symbols and the kind of arrow count only when the question asks |
| Structure | A drawn Lewis structure, structural formula or repeating unit (§7.2, §9.2), compared atom for atom and bond for bond. No AI |
| Proof / free-response | LLM rubric marking (§10) |

**Organic salts are written with the metal last** (CH₃COONa, not NaCH₃COO), in formulas and in equations: the other way gets "Write the metal last in an organic salt".

In every type, a digit followed by e means a multiple of e, never scientific notation: 3e − 2 is 3e − 2, not 0.03.

In maths, graphical answers such as "sketch y = 1/f(x)" or "shade the locus" are handled through **feature-entry**, not drawing. In science, graphs, energy profiles and labeled diagrams are drawn on the **sketch pad** (§7.2). **All formats are implemented.**

### 7.2 Input methods
- **Maths keypad (implemented)**, so no student needs LaTeX. Three tabs: **Basic** (fraction, powers, roots, |x|, brackets, π, e, i, ∞, ±, ×, ÷, ≤, ≥, ≠, ≈, degrees, θ, sin, cos, tan, ln, log, eˣ, nCr, n!), **Greek** (every lowercase letter and the capitals that differ from Latin ones) and **Full** (grouped: structures such as overline, hat, dot, prime, nCr and nPr; operators and relations; logic and proof, such as ⇒, ⇔, ∴, ∀, ∃ and ∎; sets and number sets; geometry, such as △, ∠, ∥, ⊥, ≅, ∼, segments, rays and arcs; vectors and matrices, such as the tilde under a letter, arrows, bold, i, j, k, column vectors, matrices, inverse and transpose; functions and calculus, such as inverse trig, log bases, derivatives, integrals, sums and limits; complex numbers, such as cis, Re, Im, Arg and the conjugate; statistics, such as x̄, p̂, μ, σ, P(A) and E(X)). Keys with slots insert empty boxes to fill in; a power or subscript applies to what was just typed.
  - **Answer fields on computers:** one keypad under the question types into the last answer box used; the physical keyboard works as usual. Open or closed, and the last tab, are remembered in the browser.
  - **Answer fields on phones:** the field's own on-screen keyboard (MathLive) is the only keyboard: a **123** tab (digits, x, n, y, z, operators, e, i, π, squares, powers, roots, brackets, integral, ∀) with a **Shift** key, letters, then the keypad as tabs labeled with glyphs so they fit (π√ Basic, αβγ Greek, □ⁿ, ±×, ⇒, ∈, △, **v**, ∫, ℂ, σ for the Full groups).
  - **Shift keys:** every key on the 123 tab has a shifted symbol, shown small in the key's top corner (like the labels printed above calculator keys). The app writes answers rather than computing, so the defaults are notation: the ClassPad II's own shifts that produce notation (1–3 sin cos tan, 4 eˣ, 5 ln, 6 log base, 0 π, . i, ÷ fraction, ^ √, ( [, ) ], and (−) ⇒ on ∀); its Specialist shifts as the notation they stand for (7 d/dx, 8 ≈, 9 cis, y f(x)); and common answer symbols in memorable pairs elsewhere (+ ±, − ∓, = ≠, × ·, z ≤, n ≥, e ∞, x θ, π °, i |z|, x² prime, √ nth root, ∫ without limits). **Settings › Shift keys** (marked "Mobile only", but shown and editable on every device) draws a copy of the 123 tab, each key showing its Shift symbol in the corner (outlined when changed); tapping or clicking a key opens a picker with **Default**, **Same key**, the editing commands (Copy, Cut, Paste, Undo) and every keypad key by group. Choices are saved to the account (only those changed from the defaults), so a student can set them on a computer and use them on their phone; a saved choice that is no longer offered falls back to the default.
  - **Written answers are edited as they read (WYSIWYG):** words are plain text and mathematics sits inline as live maths, never raw LaTeX. Maths starts where a keypad key is pressed, where **Maths** is pressed, or where **$** is typed; arrow keys past either end, Enter or $ of a piece of maths go back to the words, and Backspace in empty maths removes it. Pasted text with $…$ becomes maths. The answer is stored, marked and shown elsewhere as text with mathematics between $ signs. On computers the keypad sits under the answer; on phones the maths keyboard appears inside the maths.
- **Handwriting (implemented).** **Handwrite** under any answer opens a pad: write with a stylus (or a finger or mouse; once a pen is used, touches are ignored), then **Read**. The typeset result is shown to check, then **Use this** puts it in the answer box last used (as maths in a written answer). Undo and Clear work on strokes.
  - **MyScript iink** reads the strokes, through the Worker route **`/api/ink`**: it holds the owner's application and HMAC keys (`MYSCRIPT_APPLICATION_KEY`, `MYSCRIPT_HMAC_KEY`), signs each request (HMAC-SHA512 of the body, keyed by both keys), and calls the Cloud REST batch API for LaTeX. Signed-in students only; at most 400 strokes and 20,000 points; nothing is stored.
  - **AI fallback:** when MyScript's shared monthly quota (2,000 requests on the free tier) runs out, the function answers 429 and that browser skips MyScript until next month; a picture of the ink goes to the vision reader instead (the student's own key, else the free photo reader, §10.5), marked "Read by AI: check it". Any other MyScript failure falls back the same way for that one request.
  - **Settings › General › Handwriting pad** turns the pad on or off (on by default), saved to the account.
- **Structure editor (implemented).** A `structure` part shows a grid under a row of atoms and, outside Lewis structures, groups (CH₃, CH₂, CH, OH, NH₂, COOH). Tap to place, drag from an atom to bond a new one, tap a bond to make it double, triple and single again. **Move**, **Erase**, Undo and Clear. A Lewis structure has a **lone pair** tool and a charge under the grid, for the whole ion; any other structure has **+** and **−** tools for one atom. A repeating unit has an **open bond** for each end. It works by touch, mouse and keyboard (arrows move, Enter places, Shift and an arrow bond, Delete erases).
- **Sketch pad (implemented).** A written part whose question asks for a drawing (`drawing`) has a **Draw** button. The pad has a pen, straight lines, arrows, typed labels and an eraser that takes whole marks, and starts with labeled axes when the question gives them. **Use this** sends the picture to the photo reader (§10.5), which describes it in words as `[Drawing: …]`. The student checks the description in the answer ("From drawing: check it"), and the marker marks it with the rest. A drawing on paper works the same way through a photo. The sketch is kept while the question is open, and never stored.
- **Paste detector (implemented, every answer).** Answers are the student's own writing, in every mode (practice, quizzes, Challenges, daily, revision, shared problems, and monthly problems when they arrive):
  - Text from **outside the site** can't be pasted or dropped into any answer box (MathLive's Paste menu item is removed too); a short note says "Pasting from outside the site is off". Text copied on the site itself (the student's own answer, a question) still pastes, and so do 1–3 characters.
  - Each answer keeps **signals**, never shown as an accusation: blocked pastes, **bursts** (40+ characters arriving at once, not from the keypad, a photo or the pad) and seconds from showing the question to answering. They're saved with the answer history entry and, for written answers, the marking job.

---

## 8. Practice and assessment modes

### 8.1 Skill practice (core loop)
An endless adaptive stream for one skill (§5.7).

### 8.1a Review pools
- Section quizzes, unit quizzes and Section Challenges draw from **their own authored pools**, never from practice. A question's `pool` field (`section-quiz`, `unit-quiz` or `challenge`; default `practice`) decides where it is served. The build writes `reviews/section-<id>.json` (`sectionQuiz`, `challenge`) and `reviews/unit-<n>.json` (`unitQuiz`).
- **Pool sizes** (the build warns below these):

  | Pool | Size |
  |---|---|
  | Quiz pools | at least 2× the quiz's mix in every tier |
  
- Challenge problems must be Tier 4–5 (a build error otherwise). A Section Challenge is a fixed sequence, not a pool (§8.4).
- Pools include **written** (rubric-marked) questions. These are marked in the background (§10.2). The quiz summary and the Challenge average fill in as marks arrive, and quiz and Challenge achievements wait until every answer is marked.

### 8.2 Section quiz
- **8 questions**, fixed mix: 2×T1, 2×T2, 3×T3, 1×T4, drawn across the section's skills.
- Every question updates θ for its skill. An end summary shows score per skill and rank changes.

### 8.3 Unit quiz
- **15 questions**, fixed mix: 2×T1, 4×T2, 6×T3, 3×T4, drawn across the unit.
- Both quiz mixes are **config-driven**. Questions are spread round-robin across the skills, falling back to the nearest tier when a tier runs short, and served easiest first. After each question the solution is shown.
- Section quiz, unit quiz and Section Challenge are reached from the map, not from skill pages (§16.3). Each section's quiz (a checklist tile) and Challenge (a summit tile, showing the best result) sit at the foot of the section. Each unit's quiz (a star badge) sits below the unit.

### 8.4 Section Challenge
- A **fixed, authored sequence of 10–15 problems** per section; the count scales with section size (its dot points, clamped to 10–15). There is no pool and no random picking: every student meets the same problems in the same order.
- Problems are **unconventional**: synthesis across the section's skills, often with tools the course doesn't name, e.g. proofs about matrices, coordinates, tilings or grids. Any notation they use is defined in the question.
- **Graded like slopes, and served in rising order:**

  | Grade | Rating | Mark |
  |---|---|---|
  | Green | 1550–1699 (Tier 4) | circle |
  | Yellow | 1700–1849 | square |
  | Red | 1850–1899 | triangle |
  | Black | 1900–2000 | diamond |

  Each Challenge ends on **exactly one black problem**. The build enforces the length, the rising order and the single black finale, and warns if a grade is missing or fewer than a third of the problems are cross-skill.
- **Later-unit content.** Any question may draw on a later unit of the **same year**, declared by `requires` (section IDs, e.g. `requires: [matrices]`). It shows "Uses Unit 2: Matrices", and practice leaves it until last while the student has answered nothing in that section. A question that defines everything it uses still counts if the topic belongs to the later unit. The build requires the mark when a secondary skill is in a later unit. In a Section Challenge the problem can be **skipped**: a skipped problem changes no θ and is left out of the average, though it rules out a first-try sweep. The build rejects `requires` on a section that isn't in a later unit, and **any Year 11 question that requires Year 12 content**.
- **Untimed**, and progress is saved across sessions. "Try again" restarts the same sequence; the best average is kept. Started on one device, it carries on from the furthest point on any other (§17.2a), and finishing it pays XP and packs once.
- **Soft gate:** always available. If any skill in the section is below Gold, a "Recommended at Gold" warning appears before starting.
- Each problem has one **primary skill** (full update) and secondary skills (0.5× update).

### 8.5 Daily problem
- **Same problem for everyone**, changing at midnight **Australia/Perth**.
- Crossword-style weekly ramp:

  | Day | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
  |---|---|---|---|---|---|---|---|
  | Tier | 1 | 2 | 2 | 3 | 3 | 4 | 4 |

- **One per year group (implemented):** a Year 11 and a Year 12 problem each day, each targeting **the block its year group has just learnt**. Course outlines live in `content/schedules/<course>-y<yearGroup>-<year>.yaml` as blocks of school weeks ("T2 W2" to "T2 W4") and dot points; the build maps dot points to skills and checks them. The school week for a Perth date comes from the calendar files (§8.6), or for a year without one, from the WA rule (Term 1 from the Monday of 1–4 Feb, else the Wednesday of 31 Jan–3 Feb; 10-week terms with 2-week breaks; Early Easter makes Term 1 nine weeks and Term 2 eleven; engine `calendar.ts`, ported from the owner's Connectify). The target is the latest block that has started; in the holidays, the last one before them; in January, the end of the previous year. If that block has no questions yet, the nearest earlier block with questions stands in (labeled "latest with questions"). A year without its own outline reuses the latest one. Year 11 Specialist and Year 11 Methods have outlines, since both are taught out of syllabus order. Chemistry and Physics are taught mostly in order (`taughtInOrder` in `course.yaml`), so the build makes their outlines: each unit's 15 school weeks are shared among its skills by their number of dot points, and from week 31 the year revises everything it has covered. Any other year group revises everything that has questions.
- The pick is deterministic from the Perth date, course and year group (seeded hash), so it's the same for everyone with no server; its variant and words are seeded the same way. If the day's tier has no question in the target, the nearest tier stands in (lower first). Students default to their year group (§5.3a) and can switch.
- Normal attempt rules for its tier. It updates θ like any other problem.
- It has a **discussion thread** that is open the whole time (§13.1). The thread isn't linked from the problem screen; students find it through Discussions.
- **Daily streaks are per course** (consecutive days solved in that course), each with its own leaderboard. **Only the student's own year group's problem counts**: the other year's can be solved for practice, XP, and Lemmas, and its page says that it doesn't count toward the streak. The first try at the day's own problem (or a look at its solution) fixes the year group for that course and day, so changing Year in Settings can't save a streak. A written answer marked after a later day's solve still joins the streak. Because attempts are unlimited, a daily problem counts as solved only at **100%**: full credit on an auto-marked question (every part right first time), or full points on a written one (when its mark arrives). Unlimited attempts: after each one the page offers **Try again** (a written answer once its mark is in), and the solution stays behind **Show solution** until it's solved. Showing it before solving ends that day's chance: the problem is recorded as `revealed` (saved with the daily record; across devices solved beats revealed beats tried), later answers still update θ and XP as practice but never count as solved, and the page says so. The first solve extends the streak and earns the bonus; a solve counts as first-try only if it was the day's first attempt at that problem. The streaks live on the profile (`daily.courses`) and are mirrored to the public profile. A student whose record is from when one streak covered every course keeps it in each course they solved on every day the record lists; other courses get the run they earned.

### 8.5a Revision
Reached from the **Revision** tile above the map (outside the skill tree). Questions come from every pool (practice, quizzes, Challenges) through the question index (§16.3a). Normal attempt rules; answers update θ, XP and achievements like practice, and written answers are marked as usual. A session runs until the student stops, showing questions done and the average score; **Skip** moves on without recording anything.
- **Exam revision.** **Easy**: Tiers 2 and 3. **Hard**: Tiers 3 and 4. A fair coin picks the tier of each question (the other tier if one runs dry), so the mix is half and half. Scope: the whole course, a unit, a section, a skill or one of its subsections (§3); type: any, auto-marked or written. Questions that need a later unit are left out.
- **Custom revision.** Any set of tiers (none = any), type, and tags (response skills; a question matches if it has any picked tag), over the whole course, a unit, a section, a skill or one of its subsections, optionally including questions that need later units. The setup page shows how many questions match.
- Within a session no question repeats until the mix runs out, and questions the student has never answered come first.

### 8.6 Monthly problems (Tier 6)
- **Up to two problems per course each month**, each open for the whole month:
  - a **Year 11** problem, from **March** to December. There is none in January or February, because what Year 10 covers depends on the teacher;
  - a **Year 12** problem, except in a month that starts after Year 12's exams are over (December: Year 12s have finished WACE). The engine's `monthlyYearGroups` reads this from the exam periods tagged with a year group in the calendar files.
- **Scope: the previous unit.** Each problem covers the unit its year group finished most recently, judged on the first day of the month. Every unit is treated as **15 school weeks**:

  | School week (first of the month) | Year 11 problem covers | Year 12 problem covers |
  |---|---|---|
  | Before Term 1, or weeks 1–15 | The opening topics of Unit 1 (from March) | Unit 2 |
  | Weeks 16–30 | Unit 1 | Unit 3 |
  | Week 31 on (Term 4) | Unit 2 | Unit 4 |

  - **The opening topics of Unit 1** are what Year 11 has been taught by the first of the month: the skills of every block of the course's outline (§8.5) that has ended. For March 2027 that is logic, proof, the pigeonhole principle, and vectors as directed line segments in Specialist; the sine and cosine rules, radians, and combinations in Methods; the properties and structure of atoms in Chemistry; and vectors to motion graphs in Physics.
  - In every other month, a skill whose outline block hasn't ended yet is left out too: Year 11 Methods reaches conditional probability only at the end of Term 2, although it is in Unit 1.
  - A problem may also use anything from earlier units.
  - A Specialist problem may assume Methods content up to the same point, since Specialist students study Methods concurrently.
- **Never requires unlearned knowledge.** Difficulty comes from insight, not from material the year group hasn't been taught. Every problem lists the dot points it relies on, and the build checks they all come from the allowed scope. A fact from Year 10 that some teachers leave out is stated in the problem.
- **Difficulty differs by course:**
  - **Specialist:** rated 2000+, up to second-year undergraduate level in difficulty.
  - **Methods:** **substantially easier**: about 1800–2000 on the Specialist scale, no harder than first-year undergraduate. It is still labeled the course's Tier 6 problem.
  - **Chemistry and Physics:** rated 2000+, as hard as Specialist. The difficulty is in reasoning from data or a model, not in longer calculations.
  - **Specialist and Methods problems lead the student in:** numbered parts that build on each other, starting with a case or step a strong student can finish early. The results that later parts depend on are given to be shown, so one missed idea doesn't block the rest. Methods problems start from actual numbers before any letters.
- **Time standard:** a gifted student scoring 85–90% in the course should be able to fully solve the problem in **about 5–10 hours** of work over the month (**3–6 hours** for Methods), write-up included. Before a problem is sealed, its author checks this:
  1. Rate it against [`docs/rating-criteria.md`](rating-criteria.md) and the hardest Tier 5 questions in the sections it draws on.
  2. Estimate hours for each step of the intended solution, as a low–high range for that student, counting exploration and dead ends for steps that need an idea, then add the write-up.
  3. The central estimate falls in the standard, and the first milestone is reachable in about 1–2 hours, so partial progress comes early.
  4. If it falls outside, add or remove a scaffold in the stem and estimate again.
  5. Where possible, someone (the owner or a teacher) attempts it cold before it goes live.

  The per-step estimates stay with the sealed part of the problem, since they outline the solution.
- **School calendar (implemented).** Which unit each year group is in comes from `content/calendar/<year>.yaml`: WA public-school term dates (first and last school day), semesters (Terms 1–2 and 3–4) and exam periods (e.g. the ATAR practical and written examinations), from the Department of Education and SCSA. Units are counted as **15 school weeks** from the start of the school year, skipping holidays: Year 11 is in Unit 1 for weeks 1–15 and Unit 2 after, Year 12 in Units 3 and 4; before Term 1, each year group is still in last year's final unit (Year 11 counts as Year 10). The build checks the dates (four terms in order, within the year, on weekdays) and notes where a file differs from the WA rule; the engine gives the school week, the unit (`unitAt`), the units finished (`unitsFinished`), the monthly scope (`monthlyScope`), the year groups with a monthly problem (`monthlyYearGroups`) and the exams running on a date. Files exist for 2026 and 2027 (2027's later terms follow the rule until published).
- **Milestone scoring:** the problem defines **5–7 named checkpoints** (e.g. "find a useful invariant", "reduce to a recurrence", "prove the lower bound", "prove the upper bound", "handle the edge cases", "full solution"), each worth points.
- **Unlimited submissions with no penalty.** Each submission is LLM-marked against the milestones, and the student's score is the best milestone set achieved.
  - Marking always runs on the Worker (`/api/monthly/mark`), because only it can open the sealed marking guide. Free marking uses **Gemini Flash** on the owner's key (`GEMINI_API_KEY`; `MARKING_MODELS`, or `MONTHLY_MODELS` if set), not Groq, which in testing gave a correct but messy proof 0%; it makes **one request per answer** at either free effort level (1 or 2), to spare the quota. It has a **generous** daily cap per student (starting value 20 per Perth day, `MONTHLY_DAILY_CAP`), and shares Gemini's free quota with reading photos (§10.5), so a busy day can run it out: the page then says to try later or use an own key. The follow-up check stays on Groq. A student with an own key (§10.4) can instead **lend** it for each monthly answer (a box under the answer, on by default). A lent key is sent with that one request, used once for marking, and never stored or logged, and has no cap. Quotas are opaque and change often, so the cap is tuned as usage shows.
- **Answers must be the student's own work, definitely not AI-generated** (see Moderation below).
- At month end, after moderation:
  - θ updates for the tagged skills (outcome = milestone points fraction);
  - the official solution is revealed (the discussion thread has been open all month);
  - the monthly leaderboards are finalized, one per course and year group.

#### Monthly problem files (implemented)
- **One file per course, month and year group:** `content/monthly/<course>/<month>-y<yearGroup>.yaml` (e.g. `specialist/2026-12-y11.yaml`), ID `<prefix>.monthly.<month>-y<yearGroup>`.
- **Public part**, committed as is: title, skills, the dot points it relies on, rating, response skills, stem, and 5–7 milestones (ID, name, points, rubric dimension).
- **Secret part**, sealed: what earns each milestone (a rubric criterion each), the solution, a SymPy `verify` check, and the time estimate. The repository is public, so it's encrypted to the owner's public key (`content/monthly/public-key.json`; ECDH P-256, HKDF and AES-256-GCM, bound to the problem ID) and committed only as `sealed:`. The Worker opens it with the secret `MONTHLY_PRIVATE_KEY`; the owner keeps a copy of the private key.
- **`pnpm monthly`:** `seal <source.yaml>` checks a plaintext source (the public fields plus `course:` and `secret:`) against the time standard and its milestones, runs its `verify` check and writes the sealed file. `open <file>` gives the source back to the key's holder. `reveal <file>` puts the secret part in the open (`revealed:`) once the month has ended. `keygen` makes a key pair, once. Plaintext sources and the private key are refused inside the repository.
- **Build checks:** file name and ID, that the year group has a problem that month, every dot point and skill within the month's scope, the course's rating band, milestones (5–7, unique, dimensions among the response skills), a well-formed sealed part, and no `revealed:` part before the month ends (Perth time). The public part is served as `/content/<course>/monthly/<month>-y<yearGroup>.json`, listed in the course bundle's `monthly`.
- **Written ahead:** a problem can be committed before its month. The app doesn't list or show it (monthly page, home gallery, discussions, link previews) until midnight Perth time on the first, though its public part can be read in the public repository.

#### The monthly page (implemented)
- **Monthly** is a tile above the map (`/<course>/monthly`) showing this month's problem's rating for the student's year group ("Rating 2050, Dec 2026", or "None in Nov 2026"). The page opens on the student's year group, with a Year 11/Year 12 switch; earlier months are linked at the foot (`?m=<month>`).
- It shows the problem, the milestones with the student's best on each, their submissions (time, marker, points), and the leaderboard. A year group with no problem that month says why (e.g. Year 11 in January, or Year 12 in December).
- **Honor pledge:** the rules and an "I'll follow these rules" tick, once, before the first submission (saved on the profile as `monthlyPledge`).
- **Submitting:** the written-answer card (typing, handwriting, photos, paste blocking, §7.2). Each marked submission is saved with its mark and paste signals, and the record keeps the best points per milestone, in one transaction, so a stale page never lowers it. A record that didn't load blocks submitting until a reload.
- **Follow-up check:** once the best submission scores, the page offers it: `/api/monthly/follow-up` asks one or two questions about that submission (never about the official solution), the student answers in **10 minutes** (pasting blocked; it submits itself when time runs out), and the same endpoint judges the replies (consistent or doubtful, with notes for the moderator). A new best submission is asked about again.
- **After the month:** **Show solution** fetches the official solution and the milestone guide from `/api/monthly/solution`, which refuses before the month ends. The board shows everyone's best, marked unverified, until the moderation window ends; then only verified scores, at the points the moderator accepted.
- **Results:** once the window has passed, opening the course or the problem applies a verified record once: θ for the tagged skills with outcome = accepted points ÷ total (each response skill by its milestones), and 67 XP per milestone accepted **in full** (§12.4; a partly accepted milestone earns none). The grant stamps the problem ID even when it's 0 XP, so a result is never applied twice; nothing is applied for no accepted points, or while the profile failed to load.
- **Moderation page** (`/admin/monthly`, linked from Settings for the owner): every scoring record for a chosen problem, its submissions with marks and signals, the follow-up questions and replies, and a review form: points accepted per milestone (at most the student's best), "Explained live", a note to the student, and **Verify**, **Needs follow-up** or **Reject**, plus **Ban** (§12.2a; a banned student's record shows **Banned**). On Specialist, Verify is refused for a full solve or the top score until "Explained live" is ticked. The student sees the decision and note on the page.

#### Moderation of monthly answers
Monthly answers must be **definitely not AI-generated**. Automated AI-text detectors can't prove that on their own, since they misfire on genuine student writing. So the burden of proof is on the submission: it must carry evidence of being the student's own work, and a person verifies it before it counts.

**Writing rules (enforced by the answer editor):**
- Answers are written **in the app**, typed in the math editor or handwritten with the stylus.
- **Pasting from outside the site is blocked**, as in every answer (§7.2).
- Handwritten working may also be uploaded as photos of paper pages.

**Follow-up check (for any submission that earns milestone points):**
- The student answers **one or two short follow-up questions about their own solution**, inside the app with a time limit. For example: "Why does step 3 hold?" or "What changes if n is even?"
- An LLM generates and marks these from the submission. Someone who wrote the solution can answer them easily; someone who pasted it usually can't.

**Automated signals (for prioritizing review, never proof on their own):** blocked pastes and large instantaneous insertions (§7.2), saved with each submission.

**Human verification:**
- **Every submission that earns milestone points goes to a moderation queue** before it counts. The moderator sees the submissions, the follow-up answers and the signals.
- The moderator marks each submission **Verified**, **Rejected** or **Needs follow-up**. Needs follow-up means a short chat or call with the student, or an extra follow-up question.
- The owner moderates at first. An `admin` custom claim (Firebase Auth) can be granted to trusted helpers later.
- **Live explanation (Specialist monthly problems only, Year 11 and Year 12):**
  - **Who:** the **top finisher** of each Specialist monthly problem, plus anyone claiming a **full solve**, must explain their solution live before their submission can be Verified.
  - **How:** a short (about 10-minute) in-person chat or video call with the owner or a moderator, walking through the key steps and answering questions about them.
  - **If not completed:** a student who can't or won't do it within the moderation window keeps only the milestones the moderator can verify from the submissions and follow-up answers. A full solve that wasn't explained live never counts as a full solve.
  - **Methods** monthly problems don't need a live explanation; the other checks above apply as usual.
- There's a **7-day moderation window** after the month closes. Leaderboards, XP, θ updates and achievements for the monthly problem apply only to Verified submissions, once that window ends.

**Policy:**
- Using AI to produce a monthly answer disqualifies the student from that month's problem. A second offense bars them from monthly problems for the rest of the year (a ban, §12.2a).
- AI tools remain fine for learning elsewhere in the app; the rule applies only to monthly answers.
- Students see the rules and agree to an honor pledge before their first monthly submission.

### 8.7 Past papers
Every ATAR Mathematics Specialist written exam **from 2020**, transcribed with SCSA's marking key and tagged by skill. Students mark their own papers part by part; the site works out their percentage and how they did on every unit, section and skill. Each new year is added when SCSA publishes it.

**Content** (`content/past-papers/<course>/<year>.yaml`)
- Sections with SCSA's name, calculator rule, reading and working minutes, weight (% of the exam) and points, all from the cover.
- Questions keep SCSA's numbering, continuing from Section One into Section Two. Part ids follow the paper: (a), (b)(i) become `a`, `b.i`.
- Each part: prompt, points, **difficulty**, **skills** (every skill it tests, Unit 4 included) and **key** (SCSA's solution and point allocation, transcribed). SCSA's wording, Australian spelling and hyphenation are kept as printed (metres, centre, modelled, anti-differentiates, co-ordinate), in diagram labels and alt text too, so each paper reads consistently (diagram format keys such as `center:` stay as documented; a British key is reported by name). The point allocation keeps SCSA's criteria as listed: a double-ticked criterion (2 points) is written ✔✔, and none is split or invented to match the points. Diagrams are redrawn as SVG with alt text.
- **Difficulty** (colored like Tiers 1–5, §16.1), rated broadly for a well-prepared Year 12 Specialist student: **Trivial** (one step or recall, such as reading a value off a graph), **Easy** (a routine procedure), **Medium** (several standard steps, or choosing the method), **Hard** (non-routine: linking ideas or long working) or **Discriminator** (the parts that separate the top students: an unfamiliar idea, a subtle proof or justification). Rated per part, since one question often runs from Easy to Discriminator. 2020 to 2025 were rated by Claude.
- **Errors in SCSA's key:** the corrected answer is shown with a short `keyNote` ("SCSA's key says 3/4; the working gives 4/3"). Points stay as SCSA gave them.
- **Transcribed from the key**, which reprints each question with its solution. Each year is first compared with its paper (`scripts/compare_past_paper.py`: every sentence and points label); 2020–2025 differ only in a word or two. Where the key draws the answer onto a question's axes, the blank axes come from the paper.
- **Drafted by a model, reviewed by a person.** `pnpm past-paper-draft <year> <pdf-dir>` sends each section's key and paper PDFs to Gemini (`gemini-3.8-flash`, one request per section) with the schema, the skill list, the diagram format (§9.4) and the 2025 paper as the worked example. The reply goes through the build checks below; the errors go back to the model, up to 3 attempts. A draft that passes is written to `content/past-papers/<course>/<year>.yaml`, one that doesn't goes to the PDF folder. `--fix` starts from the last draft and sends back only the sections that fail the checks (after a check is added, or a reviewer's edit breaks one). The PDFs stay out of the repo. A person then checks the rendered paper against the PDFs: questions, points, diagrams, skills and every `keyNote`. The 2025 paper was transcribed and tagged by Claude; 2020 to 2024 were drafted this way and reviewed by Claude against SCSA's PDFs.
- **Build checks:** file name, id and year agree; section totals match the cover and weights add to 100; every part has points, a difficulty and existing skills; part ids are unique and in order; every diagram has alt text; maths text passes the same check as questions. Each final answer in the key is rechecked while transcribing; where it's wrong, the part gets a `keyNote`.
- **Copyright:** every page names SCSA as copyright owner and links SCSA's PDFs of the paper and key. If SCSA asks, the papers come down.

**Pages** (public and prerendered, §16.5b)
- `/<course>/past-papers`: every paper (year, section points, and signed in, the student's % or "Not marked"), then the results table. Signed out: "Sign in to save your marks and see your results".
- `/<course>/past-papers/<year>`: Section One and Section Two on one page, each headed with SCSA's name ("Section One: Calculator-free") and labeled "5 minutes reading, 50 minutes working, 45 points, 35% of the exam" and each part's points at the right. **Print** and **Mark my paper** at the top. Parts can be linked (`#q12b`).
- **Mark my paper:** under each part, its difficulty and skill tags (hidden until now, so the paper gives no hints), the key, and a box "_ / 3" (whole numbers, or halves where SCSA gives them). Section and exam totals stay at the top. **Save** with empty boxes asks: **Count as 0**, **Leave out** or **Cancel**. Parts left out count nowhere.
- **One record per paper**, editable any time (**Edit marks**). A marked paper shows "2 / 3" beside each part and highlights parts below full points.
- **Signed out**, visitors can mark and see totals; points are kept in the browser and saved on sign-in unless the account already has that paper, in which case the account's copy wins.

**Results**
- **A paper's %** is weighted like SCSA's: each section's share of its points × its weight (35 and 65 today). With one section entirely left out, it's that section's %, labeled "Section One only".
- **A skill, section or unit:** points earned / available over every part tagged with it, across marked papers. A part tagged with two skills counts in full for both.
- **The table:** "Exam average", "Calculator-free" and "Calculator-assumed" as labels, then the % for each difficulty with points marked ("Trivial 96%", "Discriminator 31%"), then every unit, section and skill in syllabus order with "earned / available" and %. Untested skills show "–". The % header lists the skills alone, weakest first, then strongest first, then back to syllabus order. A skill with under **6 points available** is muted and sorts last, so it never ranks as a strength or weakness.
- **Practice** on each skill with questions: Exam revision (§8.5a) for that skill, Easy under 50%, Hard otherwise.
- Past papers don't move θ, XP or achievements: self-marked points aren't evidence.

**Where it's linked**
- **Past papers** in the signed-out header, the home page's What's covered and the footer.
- A **Past papers** tile above the map for **Year 12s only** (§5.3a), with "4 of 6 marked", or the number of papers before any are marked.
- **Past exam questions** at the foot of each tutorial and practice questions page: one row per tagged part, in descending order: newest paper first, and within a paper the last question first (2020 Question 19(b), 19(a), …, 1(a), then 2019) (year, "Question 12(b)" linking the part, Calculator-free or Calculator-assumed, difficulty, points). Topic pages (§16.5d) show "3 past exam questions" per skill, linking that list (or, for a skill with neither page, its newest part on the paper). Not on the signed-in skill page.
- **Search:** titles like "2024 WACE Mathematics Specialist Exam and Marking Key", `LearningResource` structured data with SCSA as copyright holder, plain visible copy (§16.5b), listed in the sitemap.

**Storage:** `users/{uid}/pastPapers/{course}`: `papers.<year>.parts` maps `"<question>.<part>"` to points, only for parts entered, with `updated`. Results are computed in the browser. Saving one paper updates only that paper's field, and a failed read never saves over the document. Points entered on another device appear on an open paper without replacing a part just entered here (§17.2a).

**Not included:** timed sittings on screen, automatic checking, Methods papers, papers before 2020, school trial exams.

---

## 9. Answer checking (client-side)

Checking runs entirely in the browser. Answer keys ship in the content bundle. This is a self-study tool, so a determined cheater only cheats themselves.

### 9.1 Design: numeric sampling + form rules + typed comparators
We use precomputed checker specs rather than a full CAS at runtime.

- **Parsing:** CortexJS Compute Engine turns MathLive LaTeX into MathJSON. It is used **only for parsing and evaluation**.
- **Equivalence:** evaluate the student's expression and the key at K random points (default 8) in a declared domain, avoiding singularities, and compare within tolerance. This handles trig identities, complex expressions and algebraic rearrangements without symbolic simplification.
- **Form rules** run on the MathJSON tree. Examples:
  - `exact` (no decimals);
  - `factored`, `expanded`;
  - `polar` / `cartesian` / `exponential` for complex numbers;
  - `simplified-fraction`, `rationalized-denominator`, `single-integral` (exactly one integral; definite integrals are evaluated numerically, by Simpson's rule);
  - `+C required`.
- **Typed comparators** cover vectors, matrices, sets, intervals, equations, MCQ and feature-lists.

Rationale: a full browser CAS is either weak (Compute Engine alone) or heavy and slow on phones (Pyodide + SymPy, ~15 MB). Numeric sampling is fast and robust for equivalence, and form rules capture what WACE markers care about. SymPy is still used **offline** to verify every answer key (§11.2).

### 9.2 Checker spec (per answer)
```yaml
answer:
  type: expression
  key: "\\frac{2}{(x-1)^2}"
  vars: { x: { domain: [-5, 5], avoid: [1] } }
  samples: 8
  tolerance: 1e-9
  form: [exact, simplified-fraction]
```

Numeric answers also take:
- **`rounding`**: `probability` (4 decimal places), `regression` (3) or `money` (always exactly 2, an optional $ in front); without it, 2. **`places`** sets them when the question names its own ("to 1 decimal place"); the key is then the exact value (tan⁻¹ 4 in degrees, not 76.0). An exact form always counts (13/2, 5 + 3√3/2). A decimal counts when it's the exact value written as it is (6.5; 6.50 gets "Leave off the trailing zeros"), or, when the value needs rounding, the key rounded to exactly those places (7.60 for 7.598…; 7.6 or 7.598 gets "Round to 2 decimal places"). Money not at 2 places gets "Give money to 2 decimal places". `form: [exact]` still turns decimals away, `sigFigs` replaces this rule, and a key with a `tolerance` (an older hand-rounded key) is compared by value alone.
- **`unit`**: the answer must end with it (`m`, `cm^2`, `h`, `km/h`, `°`). Written as symbol or word, plain or in \mathrm or \text (6.5m, 6.5 m, 6.5 metres, 60 km h⁻¹). Units aren't converted. A right value with no unit gets "Include the units"; another unit gets "Give the answer in meters"; both use an attempt, as a WACE marker would take the point.

- **`sigFigs`**: the number of significant figures, read from the answer as written, scientific notation included. A right value with the wrong number of figures gets "Give the answer to 3 significant figures". Zeros at the end of a whole number may count, so 1500 passes as 2, 3 or 4 figures.
- **`workOutSigFigs`**: the question says "to the appropriate number of significant figures", and the student works out how many. The message is "Check the number of significant figures", which never names the number, and 1500 counts as 4 figures.
- **`anyUnit`** (with `unit`): any equivalent unit is right (0.500 kJ for 500 J, 9.80 m s⁻² for 9.80 N kg⁻¹), in any usual notation, with SI prefixes. A right value with no unit gets "Include the units"; a unit of another quantity gets "Check the units".
- With `sigFigs`, `tolerance` is the relative slack for rounding along the way, and the key is given to at least one more figure than the answer (`verify` checks it).

**Structures** (`type: structure`) are keyed in SMILES (`CC(=O)O`, `[NH4+]`), with `*` for each open bond of a repeating unit (`*CC(*)Cl`). Groups count as their atoms, and every hydrogen atom must be there. `lonePairs: true` is a Lewis structure: the lone pairs count, the build works them out from the valence electrons, and only the total charge counts. Without it, each charge must be on the right atom. `geometry: cis` or `trans` reads the sides of the C=C bond from the drawing. A repeating unit may start anywhere in the chain. The messages are "Right bonds, but check the lone pairs", "Check the charge", "Show every hydrogen atom", "Right atoms and bonds, but the wrong isomer", "Draw the groups above or below the double bond", "Show one open bond at each end" and "Bond every atom to the rest". The build draws and checks every key, so these parts need no `verify`.

**Chemistry answers** (`type: formula`, `type: chemical-equation`) have these messages: "The equation isn't balanced", "Use the lowest whole numbers", "Include the state symbols", "Check the state symbols", "Check the arrow", "Write the metal last in an organic salt", "Right atoms, but write the formula the usual way". All use an attempt. The build rejects a key that doesn't balance, isn't in the lowest whole numbers or writes an organic salt metal first, so these parts need no `verify`. Content writes chemistry as `$\ce{…}$`.

### 9.3 Parameterized questions
- **Runtime templates:** parameter ranges plus constraints. The client instantiates random values and computes the key and checker in JS. Used for simple arithmetic-type items, mostly Tiers 1–2.
- **Pre-generated variants (the default):** concrete variants are written into the question file (about 8–12 per numeric question), each SymPy-verified, and the build renders every variant's figure. A variant may carry its own figure coordinates (parameters starting with `_`, such as `_A: '1.2, -0.8'` and `_view`, used as `A: [{{_A}}]` in the figure; verify code never receives them), so a figure always matches its numbers. Numeric geometry questions have 5 variants each. Chosen over random values per serve: every served instance is checked before it ships, figures stay accurate, and serving, marking and storage only ever handle a variant number. Revisit if logs show students meeting repeats often.
- **Mandatory rule for trigonometric simultaneous-equation problems** (collisions, interception, flight direction with wind, relative velocity): always pre-generate, and verify that
  - (a) answers are **small whole numbers**, or the intended exact values;
  - (b) the problem is **solvable on a low-power CAS calculator**, meaning an old, slow, unreliable CAS with `solve` and graphing. In practice:
    - `solve` on the system returns the intended solution quickly from default settings;
    - any graph intersections are clearly identifiable in a standard window;
    - no step relies on heavy symbolic simplification that a weak CAS would choke on or return in an unrecognizable form.
- `requiresCalculator: true` is set only when a calculator is genuinely needed (combinations with large numbers, vector/trig calculations with non-exact values).

### 9.4 Diagrams
- **Declarative spec → SVG**, rendered by a small in-house renderer (or a JSXGraph/Mafs-style library):
  - points, segments, vectors, angles, circles, polygons;
  - function curves, asymptotes, Argand diagrams, slope fields;
  - 3D vectors as projected views.
- Diagram specs reference question parameters, so diagrams update with parameterized variants. They are LLM-authorable and validated at build time.
- **Format (implemented):** a fenced ` ```diagram ` block of YAML inside any Markdown (tutorials, stems, solutions, prompts, options). It has a `view` in math coordinates (`[xmin, xmax, ymin, ymax]`, y up), optional `width`, `grid`, `axes`, named `points`, a screen-reader `alt`, and a `draw` list. Element types: `point` (filled, or `open` for an excluded point), `segment` (dashed, equal-length ticks), `vector` (arrowhead), `angle` (arc or right-angle mark), `circle` (radius or through a point, optionally filled), `polygon`, `text` and `north` (bearing arrow). Labels are LaTeX. Colors are theme tokens (`ink`, `accent`, `muted`, `good`, `bad`), so diagrams work in dark mode.
- **Graphs (implemented).** Formulas are plain text (`(x + 1)/(x - 2)`, `2sin(x) + 1`, `e^(-t/2)cos(3t)`), with implicit multiplication, `pi`, `e`, `|abs|` and the usual functions, compiled by a small built-in parser (`expr.ts`), not the answer checker. Any number in a diagram may also be a formula (`pi/2`, `2sqrt(3)`).
  - `function`: y in terms of x, sampled finely and clipped to the view; the pen lifts where the graph jumps through an asymptote, so branches are never joined. Optional `domain` and a `label` placed beside the curve (`labelAt` picks the x).
  - `parametric`: x and y (and z in 3D) in terms of t over a range.
  - `line`: infinite, clipped to the view, given as `through: [P, Q]`, `x: c`, `y: c`, or `slope` and `intercept`; dashed for asymptotes.
  - `ray`: from a point, through another point or at an `angle` in degrees, optionally with an `open` start (Argand loci such as arg(z − 1) = π/4).
  - `region`: the area between `fn` and `fn2` (default the x-axis) from x = a to x = b, shaded (areas and integrals).
  - `slopefield`: short segments of slope dy/dx(x, y) on a grid of spacing `step`, usually with a solution `function` over it.
  - `axes` takes labels (`x: '\text{Re}'`, `y: '\text{Im}'` for an Argand diagram) and `ticks` (one spacing or `[x, y]`); tick numbers have a halo in the background color, so they stay readable over a slope field; a spacing in π (`pi/2`) labels ticks as fractions of π. A tick at the arrow end of an axis is left off, so its number never sits on the arrowhead. The grid follows the tick spacing.
- **3D (implemented).** With `projection: { azimuth, elevation }` (default 30° and 20°), points take three coordinates and are drawn in an orthographic view (x toward the viewer and left, y right, z up); the view fits the drawing, so `view` is optional. `axes: { length }` draws x, y and z axes, and `ticks` (one spacing or `[x, y, z]`) marks and numbers them (numbers above the x and y axes and right of the z axis; a tick at an arrow end is left off); `vector`, `segment`, `point`, `polygon` (filled for a plane patch), `text`, `line`, `ray`, `parametric` (space curves) and `sphere` (outline and dashed equator) work in 3D. Circles, functions, regions and slope fields are 2D only, and the build says so.
- **Structures (implemented).** A fenced ` ```molecule ` block takes `smiles`, `alt`, and optionally `lonePairs: true` (with brackets and the charge around an ion) and `geometry`. It is laid out automatically.
- The build parses and renders every diagram, for every question variant, and fails on unknown points, bad numbers or unfilled placeholders. Both axes share one scale, so it also fails on a diagram over 2.5 times taller than wide: rescale the tall axis (y in hundreds, said in its label). A long axis name widens the drawing rather than being cut off.

### 9.6 Word variety (implemented)
Word problems change their story each time, not just their numbers, so they don't read the same twice.
- `content/words.yaml` holds named word lists: people's names, aircraft, vessels, river crossers, road vehicles, and matched unit sets (km with km/h, nautical miles with knots, miles with mph). Entries are words, or records with fields (a crosser's `name` and `verb`; a unit set's `distance` and `speed`).
- A question names a list per slot: `words: { who: person, craft: aircraft, u: units }`, and its text uses `{{who}}`, `{{craft}}`, `{{craft.a}}` ("a"/"an" added), `{{craft.A}}` (capitalized, for a sentence start) and `{{u.speed}}` (a field).
- **Truly random per serve:** each serve picks an entry for every slot at random, independently of the numeric variant; two slots on the same list never get the same entry. The picks (entry indices) are stored with the serve (attempt, marking job, Challenge state), so a question reads the same when it's marked, resumed or reviewed. The marking server checks picks against the deployed lists before filling the question.
- **Words never change an answer.** The build fails if a slot appears in an answer key or verify code, and if a list is unknown; numbers stay in the variant. A unit swap only relabels: answers are given in the question's own units.
- People are referred to by name only, never by pronoun, so any name fits any sentence.
- Lists grow with content: add a list when a new kind of story needs one (foods, sports, clubs, subjects for combinatorics).

---

## 10. LLM marking (free-response, appeals, monthly problem)

### 10.1 Marking request
- Input: question, model solution, **rubric** (criteria with points), **rubric dimensions** (mapped to response skills), and the student's answer (text + LaTeX).
- Output (strict JSON): per-criterion points, total score `s`, per-dimension scores, short feedback per criterion, and overall feedback.
- The rubric breakdown and feedback are shown to the student.
- **The marker is instructed to be strict.** It acts as a demanding WACE marker:
  - It awards a criterion only when the work clearly and correctly establishes it.
  - It gives no credit for correct answers with missing or invalid justification where the rubric requires reasoning.
  - It penalizes imprecise language and notation according to the rubric dimensions.
  - When in doubt, it does not award the mark.
- **Line-by-line check first.** Before any verdict the marker lists every false or unjustified statement in the work (`errors`: part, quote, problem), including a proof that never states what it was asked to prove. A part with any listed error isn't complete, even if errors cancel and the last line is right.
- **Science answers** are marked by the same marker with rules of their own, chosen by the question's course. Chemistry: every line of a calculation needs a clear subject (n(NaOH) = …), the mole ratio must be shown, and exact terms are needed. Physics: the relationship comes before the numbers, and vectors need a direction. Both: units on final values, 3 significant figures, and explanations that link cause to effect.
- **No spoilers.** Feedback names what to check, never the right value, the final answer or the missing step, because the student may revise and resubmit.
- **Any valid method.** A part judged complete gets every criterion in full. Otherwise each criterion is met by the step in the student's own method that serves the same purpose (different origin, base vectors, theorem…); points are lost only for listed errors and missing steps, and an error loses points once, where it happens: a later step that correctly applies a valid method to the student's own earlier result keeps its points (follow-through), unless the error made it trivial. Rubric criteria name their purpose and give the model solution's way as an example.

### 10.2 Providers and transport
- **Default: free tier.** The Worker route **`/api/mark`** holds the owner's free-tier key (Groq; see As built) and calls the model **synchronously**. Over quota, it returns **429**.
- **Async UX with a client retry queue:**
  - The submission is saved as a pending job in Firestore (`users/{uid}/markingJobs`).
  - The UI shows "Marking…" and the student **keeps practicing**.
  - The open app retries with exponential backoff. If the app is closed, it resumes on the next visit.
  - When a result lands, a toast appears and θ, gates and achievements update at that moment, using θ at application time.
- **Nudge to BYO key:** the pending state explains that the free queue may be slow, and offers a one-tap "Add your own key for instant marking".
- **As built:**
  - The function loads the question, rubric and model solution from the deploy's own content files (never from the request), and needs a Firebase ID token.
  - **Free marking is Groq only** (`openai/gpt-oss-120b`, medium reasoning effort). Gemini's free tier is kept for reading photos, since a consensus mark used 3 of its ~20 requests a day per model. In testing, Groq gave a correct but messy handwritten proof 0% while Gemini 3.8 Flash gave it 100%; that's the accepted trade-off for free marking (an own key fixes it).
  - **Marking effort** (Settings slider, saved to the account per marker): the free marker offers 1 (one Groq run) and 2 (three runs by consensus; the default). With an own key, 1–10 (default 3) pick the model, reasoning effort and number of runs, from `EFFORT_LEVELS` in `packages/content/src/marking.ts`. Settings shows only the number. The slider always shows 1–10; without an own key, 3–10 are shown hatched and the thumb stops at 2.
  - A step that sorts a transcription into "Answer" and "Rough work" was tried and dropped: on one run it moved steps the proof relied on into rough work. Groq's vision model (Qwen) was also tried as a reader and looped on rough work.
  - Own-key Gemini marking uses Gemini 3.8 Flash, then 3.5 Flash. Flash-Lite is **not** used for marking: in testing it gave the same proof 100% one time and 20% the next. When the marker is busy, the reply is 429 or 503, and the answer waits in the queue and retries. A late mark beats a wrong one.
  - **Consensus:** every answer is marked three times in parallel. Each criterion takes the median award, completeness needs a majority, and the feedback comes from the run closest to the median total. If some runs fail, the rest still count.
  - **Any valid method:** criteria are matched to the equivalent step of the student's own method, and a different method never loses marks. The marker also judges, per part, whether the answer completely and correctly proves what was asked. A part judged so gets **full marks**, set in code. Rough working and abandoned attempts on photographed pages aren't penalized unless the argument depends on them.
  - Points come from the rubric, not the model: awards are clamped to each criterion's maximum and rounded to halves, and missing criteria score 0.
  - Content skills get `freeResponseOutcome(s)`. Each rubric dimension updates its response skill using that dimension's own score.
  - Jobs live in `users/{uid}/markingJobs`. The open app marks one at a time and retries with backoff (15 s, doubling, up to 30 min; Retry-After wins if longer).
  - **Several devices:** every change to a job is a transaction on its saved copy, so an old copy never overwrites a newer one (an answer kept on one device can't be resubmitted from another). A device claims a job (`lease`: tab id and end time, 5 minutes to mark and 2 to apply) before marking it or applying its mark, so open devices never do either twice. Decisions made offline are saved on reconnecting; a mark is only applied online.
  - Every written answer is listed at `/{course}/marked`.
  - An appeal moves θ by K·w·(new − old), which is exact because the expected score is unchanged, and corrects the gate count. XP isn't clawed back.
  - The key is the Worker secret `GEMINI_API_KEY`.

### 10.3 Appeals
- One appeal per answer, on the kept submission (§6.3); none in Iterate Mode (§6.4). The student writes an argument.
- The **same model** re-marks with the original submission, rubric, first verdict and the student's argument.
- The re-mark is **final and can go up or down**. There is no manual review.
- The appeal prompt keeps the strict stance. It changes a mark only if the student's argument identifies a concrete error in the original marking. Persuasive or emotional appeals without substance don't move the mark.

### 10.4 Bring-your-own key
- Providers: **Gemini, Claude, OpenAI**.
- The key is stored **only on the device** (localStorage) and never sent to the owner's servers, except when the student lends it for a monthly answer (§8.6): then it goes with that one request to the Worker, which marks with it and doesn't store or log it.
- Calls go **directly from the browser** to the provider (e.g. Anthropic's direct-browser-access header).
- As built: Claude uses `claude-opus-5-5` at medium effort, with structured output and the default server-side refusal fallback. Gemini uses the same model chain as the free tier. OpenAI uses `gpt-5-mini`. The key is set at `/settings`.
- BYO keys also enable:
  - unlimited monthly-problem submissions, marked with the lent key (§8.6);
  - instant marking, with no queue;
  - their own vision model for reading handwriting when the MyScript quota runs out (§7.2), instead of the free photo reader.

### 10.5 Photo answers
- Written answers can be **photographed**: the Photo button takes a picture with the camera or uploads one.
- **Several photos** (up to 6 pages of one answer) can be taken one by one with the camera or uploaded together. They show as numbered thumbnails and are read together, in order, as one answer. The reader ignores crossed-out work and straightens rotated pages. Transcription may fall back to Flash-Lite.
- Each photo is shrunk on the device (longest side 1600 px, JPEG) and sent to **`/api/transcribe`**, or straight to the student's own provider (§10.4). This is a vision model told only to transcribe the handwriting into text with LaTeX maths, marking unreadable parts [illegible].
- **Drawings** are described in words as `[Drawing: …]`: the parts, labels, arrows and curves, and never whether they are right. The marker marks the description, and doesn't deduct for neatness.
- **Drawn structures** (`type: structure`, §7.1): the structure pad has **Take photo** and **Upload** too. `/api/transcribe` with `as: "structure"` copies one drawing into atoms with positions, bonds, charges and lone pairs, exactly as drawn, and `structureFromReading` puts it on the pad ("From photo: check it"). Undo brings back what was there. The checked structure is then marked by the checker like any drawn one, so the reader never sees the question or judges the answer.
- The transcription is added to the answer box, labelled "From photo: check it", for the student to correct before submitting. Marking and appeals then use that text as usual.
- **Photos are never stored.** `/api/transcribe` uses the same sign-in check as `/api/mark`, accepts one JPEG, PNG or WebP of about 3 MB at most, and reports 429 when over quota.

---

## 11. Content pipeline (offline, owner-run scripts)

Content is written **offline** by the owner (with Claude Code) as files committed to git, then checked by the build.

### 11.1 Question files
Each question in `content/questions/<course>/<unit>/<section>/<skill>.yaml` has:

| Field | Contents |
|---|---|
| `id`, `version` | Identifier and version |
| `skills` | Primary skill, plus secondary skills for cross-skill problems |
| `rating` | 1000–2000+; the tier is derived from it |
| `responseSkills` | Difficulty per response skill (auto-marked) or rubric dimensions (free-response) |
| `requiresCalculator` | Only when genuinely needed |
| `stem` | Text with LaTeX |
| `diagram` | Diagram spec |
| `parts` | Answer checker specs |
| `params`, `variants` | For parameterized questions |
| `solution` | Full worked solution |
| `rubric` | Free-response only |
| `milestones` | Monthly problems only, in their own files (§8.6) |
| `verify` | SymPy script that recomputes every answer key |

Emphasis by tier:
- **T1–T2:** retrieval, notation, routine application.
- **T3–T4:** WACE exam style and its hardest items.
- **T5–T6:** creative, unfamiliar framing; multiple approaches; proof; synthesis across skills; no template feel. Tier 5 never goes above first-year undergraduate level. Tier 6 (monthly problems only) may reach second-year undergraduate difficulty, but only using knowledge already taught (§8.6).

Language rules for every question and solution:
- **Only taught terms.** Use vocabulary from the syllabus up to that skill (and the glossary built from tutorials, §3.1).
- **No untaught jargon.** Describe any other concept in plain English inside the question, without naming it. For example, write "the point where the three lines from each corner to the midpoint of the opposite side meet", not "the centroid".
- **Only taught facts.** A question may rely only on facts from the syllabus up to that skill, its tutorials, and the core of Years 7–10 (angles at a point and on parallel lines, angle sums, congruence and similarity tests, Pythagoras, isosceles triangles, parallelograms). Any other fact, however familiar to a mathematician (e.g. an isosceles trapezium's base angles are equal, an angle bisector splits the opposite side in the ratio of the sides), is either stated in the stem or proved in the solution in a line or two from taught facts, so a student who doesn't know it can still find it. Difficulty comes from insight, never from recall of an obscure result.
- **Rubric criteria name a purpose, not a method.** Each criterion says what the step achieves, with the model solution's way as an example: "Finds the angle at B in terms of ∠A (e.g. ∠ABC = 90° − ∠A, angle sum of triangle ABD)", not "Angle sum of triangle ABD gives ∠ABC = 90° − ∠A". A student using a different valid method can then meet every criterion. Only when the question itself names the method (e.g. "Prove by contradiction") may a criterion require it.
- **Templates for routine setups.** Questions whose setup is routine use parameterized variants. For example, a "no two identical letters adjacent" arrangement question uses a list of words (MISSISSIPPI, GENERATED, METASTASIS, …), with each variant's answer computed and verified by the generator.

### 11.2 Verification (all must pass before merge)
1. **CAS verification:** run each question's SymPy `verify` code. It must reproduce every answer key, and every pre-generated variant. Any mismatch fails the build, and so does a question with computed answers but no `verify` code. Each variant's verify code gets 120 seconds; one that runs longer fails with a timeout rather than holding up CI. Variants run in parallel, one process per CPU. CI verifies only the changed question files, and every question when the code that checks answers changes; the question generator verifies only its drafts. Geometry answers are measured from a figure built from coordinates (helpers in `scripts/verify_geometry.py`), not re-derived from the theorem being tested.
2. **Constraint checks:** schema validation, form-rule sanity, diagram spec validity, and the trig simultaneous-equation constraints (§9.3).
3. **Owner review** in git/PR.

There is **no second-model cross-check** (another model solving every question independently): there isn't the quota for it. Student error reports (§11.4) catch what SymPy and review miss. The one exception is the questions and tutorials written by scheduled runs in December 2026 (Methods, Chemistry and Physics, then extra questions for Methods and Specialist): a separate run solves and reviews them before the owner does (`docs/methods-queue/README.md`).

Tutorials (§3.1) are reviewed by the owner, with a deliberate pass for clarity: each explanation should be followable by a student meeting the topic for the first time.

### 11.3 Build
`npm run build:content` validates everything and emits static JSON bundles (per course, per skill) deployed with the site as Cloudflare static files. This costs no Firestore reads.

### 11.4 Error reports (implemented)
1. **Report error** sits next to Share on every question (practice, quizzes, Challenges, daily, revision, shared problems, the Questions page) and at the end of every tutorial. It opens a dialog with one field, *What's wrong?* (up to 2,000 characters).
2. The report goes straight to Firestore `reports/{id}`: course, question or tutorial ID, the exact variant and words the student saw, the question's tier, the note, the student's name and uid, and status `open`. Rules let students create their own reports and read them back, nothing else.
3. **The owner reviews** at `/admin/reports` (linked from Settings for the owner's account, named by its uid in `firestore.rules` and `OWNER_UIDS`; an `admin` custom claim also works, for moderators later). Each report links to the exact problem it describes (a share link, §16.4c) or the tutorial. **Confirm** or **Dismiss**; either can be reopened.
4. Fixes ship in the next content release; nothing is hidden automatically. No server function, model call or GitHub token is involved.
5. **Rewards:** the next time a reporter opens the course (once per session), each newly confirmed report earns 50 XP and counts toward Spot the Flaw (P18) and, on a Tier 5 or 6 question, Counterexample (D21).

### 11.5 Batch question generation
Drafting questions at volume goes through the **Claude Message Batches API**, at half the price of normal requests; answers come back within 24 hours, usually within one. `pnpm generate` (`packages/content/src/generate/`) runs it, from a checkout or from the **Generate Questions** GitHub workflow.

- **What to ask for:** `--skill <id> --tier <1–5> --count <n>` (repeat `--skill` for several), or `--fill`, which asks for what each skill still needs to meet its size targets (§3.2): the Tier 5 minimum first, a couple each at Tiers 1–2, the rest split between Tiers 3 and 4. `--unit`, `--section` and `--skill` narrow `--fill`. Specialist only for now: the prompt is written for Specialist, so `--fill` skips Methods and a Methods `--skill` is refused. Geometry skills get enough written questions to keep their 55% share. Tier 6 is never generated. One request asks for at most 5 questions; a batch of more than 40 requests needs `--max-requests`. `pnpm generate plan` prints the requests without sending anything (`--dump` writes them to `content/drafts/requests.json`).
- **Prompt:** the system prompt is the same for every request and cached for an hour. It is read from the files that define the rules, so it never drifts from them: the SPEC sections on skill sizes, tiers, response skills, answer formats, checking, question files and verification; [`docs/rating-criteria.md`](rating-criteria.md); the question schema; the SymPy verify convention and geometry helpers; the response skills and word lists; and the first practice question of each kind (variants, words, diagram, written, MCQ, expression, vector, multi-part) as examples. The requested tier is a target for the question, not the rating: the model rates what it wrote, keeps a lower rating rather than rounding up into the band, and adds a `ratingNote` to every question naming its hardest step and the closest calibration anchor. Each request's message carries its skill: place in the course, summary, dot points, subsections with their question counts, suggested-first skills, the glossary terms taught so far, the tutorial, every existing question (title, subsection, rating, kind) and the two existing questions closest to the requested tier.
- **Model:** `claude-opus-5-5` at high effort, 32,000 output tokens per request (`--model`, `--effort`, `--max-tokens` change them). Batches can't use server-side refusal fallbacks, so a refused request is reported for rerunning.
- **Collecting:** `pnpm generate collect [batch-id] [--wait]` (default: the last batch submitted from this checkout). Each draft is checked exactly as committed content is: the content build and the SymPy verification, in a scratch copy of `content/`. Drafts that pass are appended to their skill's question file (written ones to `<skill>-proofs.yaml` where it exists; a skill with no file gets `unit<N>/<section>/<skill>.yaml`) under a header naming the batch and date, with any `ratingNote` from the model as a comment above the question. Drafts that fail go to `content/drafts/<batch>/<skill>.yaml` (gitignored) with their errors above them, and answers with no usable YAML are saved there as text with a rerun command. `content/drafts/<batch>/report.md` lists what was added, what failed, the tokens used and the estimated cost.
- **Review:** added questions are drafts like any other: the owner reviews them in git before merging (§11.2).
- **GitHub workflow** (`.github/workflows/generate-questions.yml`, run by hand from the Actions tab): submits a batch from its inputs, waits for it (up to 5 hours), collects it, checks the content again, and pushes the result to a new branch `questions/<batch-id>` for review. Given a batch ID instead, it only collects. It needs the repository secret `ANTHROPIC_API_KEY`.

---

## 12. Gamification

### 12.1 Achievements

Achievements are Khan-style badges that **feel like rewards** and must be **deliberately earned**. There are **111** of them across **seven tiers**. Even the easiest tier needs sustained effort.

| Tier | Points | Count | Of which secret | Intended feel |
|---|---|---|---|---|
| **Platinum** | 10 | 26 | 1 | Weeks of steady, serious work |
| **Diamond** | 25 | 25 | 2 | A term of dedicated work |
| **Ruby** | 50 | 21 | 4 | Strong mastery of a unit |
| **Tanzanite** | 100 | 17 | 4 | Top-student territory |
| **Vibranium** | 250 | 14 | 5 | Exceptional; few will earn any |
| **Solarium** | 600 | 5 | 2 | Near-mythical |
| **Antimatter** | 1500 | 3 | 2 | Possibly never earned |
| **Total** | | **111** | **20** | |

**Rules**
- **Secret achievements (🔒)** are fully visible: name, tier and points are shown like any other achievement. Only the **criterion is hidden** ("???") until earned, so the **name serves as the hint**. Secrets are esoteric and skew toward the high tiers.
- **Course scope:** achievements are earned once per course. When new courses launch, the course-scoped set is instantiated for each one, including the daily streak ones, which use that course's streak. The economy ones (P24–P26, D23–D25, R19–R21, T17, V14) read the account-wide Lemma economy (§13) and are checked shortly after it changes.
- **Definitions:** criteria are declarative in `content/achievements.yaml` (generated from the tables below; the build checks tier counts, secrets and points against them) and evaluated client-side after each resolved question, quiz, challenge or daily/monthly result. Counters (first-try streaks, per-tier correct counts, weekly counts, one-off flags) and earned dates live in `users/{uid}/courses/{course}/meta/achievements`.
- **Several devices** share that record. Each event is added to whatever is saved at that moment, in one transaction, so a device with an old copy never overwrites another's stats or achievements, and each one is awarded once. Events that can't be saved wait and are sent again. Coming back to the app, or opening the Achievements page, takes in what other devices earned. An achievement the economy was credited for (§13.10) but the record lacks is put back, marked **Earned** with no date, and the public profile's copy is re-sent at least once a day.
- Achievements whose feature doesn't exist yet have `pending` rules: they're listed as "Not available yet" and can't be earned until the feature ships. None are pending now.
- **Feature events (Phase 1).** Daily problems, written answers, appeals, discussion posts and the leaderboards feed the same stats:
  - **Daily:** each solved day is kept (first try or not; a day counts once, whichever year group's problem it was). Full Week and Perfect Week check the Mon–Sun week; Calendar Month every day of the month; Weekend Warrior and Sunday Best count weekend and first-try Sunday solves; the streak achievements use the course's daily streak. A solve is first-try only if it was the day's first attempt at that problem (a written answer is one submission, so a 100% first submission is a first-try solve).
  - **Written answers:** 100% answers in total and in a row (an appeal that lifts a score to 100% counts toward the total). An appeal from below 60% to 100% earns its achievement.
  - **Discussions:** each thread posted in counts once (any post or comment). The week-and-discussions achievement needs a perfect week with a post in a thread for each of its days.
  - **Monthly problems:** a verified result feeds the stats when it's applied, after the moderation window (§8.6), keeping points, total and whether it was a full solve per month. A milestone means any accepted points; a full solve, every milestone in full; ≥ 50% counts accepted points. "Consecutive" counts back over the months that had a problem for the student's year group, so a month with none (Year 12 in December) doesn't break a run, and a missed one does. Single submission: the record has exactly one. Within 72 hours: the best-so-far across submissions first had every milestone in full within 72 hours of the problem opening (Perth). The only full solver: the only verified full solve on that problem. Annus Mirabilis: every day of the calendar year solved first-try, and every problem that year for the student's year group fully solved.
  - **Top of the Month:** checked when the leaderboards open on the last day of a month (Perth): #1 on that course's board, alone, with at least one other student on it.
- Earning one grants XP (4 × points) and shows a toast.
- **Tier designs continue the rank ladder:** the Platinum and Diamond achievement tiers deliberately parallel the Platinum and Diamond mastery ranks (§5.4). Their designs are **very similar**:
  - same colors, materials and finish (metallic platinum, faceted diamond);
  - same frame shape and insignia motif.
  - The only differences are the achievement's own emblem in the center and where it appears: achievement shelves and toasts, as opposed to tree nodes and rank labels.
  - Ruby, Tanzanite, Vibranium, Solarium and Antimatter extend the same visual language upward. Each step is more elaborate than the last, e.g. richer materials, glow and motion for Solarium, and an inverted or void treatment for Antimatter.

**Terms used below**
- *Correct* = resolved with outcome > 0.6, the same as the rank gate (§5.4).
- *First-try* = correct on attempt 1.
- *T3+* = Tier 3 or higher.
- Free-response counts as *100%* only with a rubric score of 100% and no appeal.
- Daily-problem rules use Australia/Perth dates.

#### Platinum (10 pts, 26)
| # | Name | Criterion |
|---|---|---|
| P1 | Groundwork | 100 correct answers at T3+ |
| P2 | First Light | Gold in 10 skills |
| P3 | Gilded Section | Every skill in one section at Gold+ |
| P4 | Platinum Standard | First skill at Platinum rank |
| P5 | Over the Edge | First Tier 5 question correct |
| P6 | Clean Sheet | A perfect Section Quiz (8/8, all first-try) |
| P7 | Ten in a Row | 10 consecutive first-try correct at T3+ |
| P8 | Full Week | Solve all 7 daily problems of one Mon–Sun week |
| P9 | Weekend Warrior | Solve 4 weekend (Tier 4) daily problems |
| P10 | Proof Positive | A free-response answer at 100% |
| P11 | Challenger | Complete a Section Challenge with average outcome ≥ 0.5 |
| P12 | Fortnight | 14-day daily-problem streak |
| P13 | Tier 4 Ten | 10 Tier 4 questions first-try correct |
| P14 | Unit Scholar | ≥ 13/15 on a Unit Quiz |
| P15 | All-Rounder | Every response skill at Silver+ |
| P16 | Wordsmith | Gold in both Clarity of expression and Precision of language |
| P17 | First Milestone | Score at least one milestone on a monthly Tier 6 problem |
| P18 | Spot the Flaw | Report an error that gets confirmed |
| P19 | Comeback | Regain a rank previously lost under the buffer rule |
| P20 | Synthesist | 10 cross-skill problems correct |
| P21 | Broad Base | Gold in at least one skill in every section of a unit |
| P22 | Explorer | Resolve at least 10 questions in every skill of a unit |
| P23 | 🔒 Last Gasp | Solve a Tier 5 question on its 5th and final attempt (not in Iterate Mode, §6.4) |
| P24 | First Edition | Open a card pack (§13.7) |
| P25 | Research Grant | Build an institute (§13.3) |
| P26 | Lemma by Lemma | Buy 25 theorem levels (§13.2) |

#### Diamond (25 pts, 25)
| # | Name | Criterion |
|---|---|---|
| D1 | Deep Roots | 500 correct at T3+ |
| D2 | Diamond Cut | First skill at Diamond rank |
| D3 | Platinum Section | Every skill in a section at Platinum+ |
| D4 | Frontier Ten | 10 Tier 5 questions correct |
| D5 | Twenty-Five Straight | 25 consecutive first-try correct at T4+ |
| D6 | Flawless Unit | A perfect Unit Quiz (15/15, all first-try) |
| D7 | Calendar Month | Every daily problem of a calendar month solved |
| D8 | Challenge Conquered | A Section Challenge with average outcome ≥ 0.8 |
| D9 | Unit Challenger | Complete all three Section Challenges of a unit |
| D10 | Prover | 10 free-response answers at 100% |
| D11 | Well-Rounded | Every response skill at Gold+ |
| D12 | Rigour | Platinum in the Proof response skill |
| D13 | Halfway There | ≥ 50% of milestone points on a monthly problem |
| D14 | Sharpshooter | 50 first-try correct at T4+ within one calendar week |
| D15 | Golden Unit | Unit rank Gold |
| D16 | Sunday Best | 8 Sunday daily problems solved first-try |
| D17 | Ascent | Raise one skill's θ by 300 within 7 days |
| D18 | Cross-Pollinator | 50 cross-skill problems correct |
| D19 | Steady Hand | 50 consecutive resolved questions at T3+ with outcome > 0 (no give-ups; Iterate answers neither extend nor break it, §6.4) |
| D20 | Annotator | Post solutions in 25 different daily/monthly discussions |
| D21 | 🔒 Counterexample | A confirmed report on a Tier 5 or Tier 6 question |
| D22 | 🔒 Contradiction | Solve a Tier 5 question first-try in a skill where you are Unranked |
| D23 | Faculty | Fill all 12 staff slots of an institute |
| D24 | Gilt Edges | Hold 5 foil cards |
| D25 | Curator | Collect 75 different cards |

#### Ruby (50 pts, 21)
| # | Name | Criterion |
|---|---|---|
| R1 | Bedrock | 2,000 correct at T3+ |
| R2 | Diamond Section | Every skill in a section at Diamond |
| R3 | Frontier Fifty | 50 Tier 5 questions correct |
| R4 | Fifty Straight | 50 consecutive first-try correct at T4+ |
| R5 | Platinum Unit | Unit rank Platinum |
| R6 | Century | 100-day daily-problem streak |
| R7 | Clean Sweep | A Section Challenge with every problem first-try correct |
| R8 | Master Prover | 50 free-response answers at 100% |
| R9 | Polished | Every response skill at Platinum+ |
| R10 | Fluent in Proof | Diamond in the Proof response skill |
| R11 | Quiz Machine | 10 perfect Section Quizzes |
| R12 | Diamond Ten | Diamond in 10 skills |
| R13 | Regular | At least one milestone on 3 consecutive monthly problems |
| R14 | Perfect Week | Every daily problem of a Mon–Sun week solved first-try |
| R15 | Frontier Streak | 5 consecutive Tier 5 questions first-try correct |
| R16 | 🔒 Taxicab | θ exactly 1729 in any skill after an update |
| R17 | 🔒 Clutch Appeal | An appeal that moves a score from below 60% to 100% |
| R18 | 🔒 Ouroboros | Reach Diamond in a skill after having dropped it to Tier 1 |
| R19 | Complete Works | Complete an era set |
| R20 | Time Traveller | Fire 250 Time Warps |
| R21 | 🔒 Lucky Draw | Pull two Diamonds from one pack |

#### Tanzanite (100 pts, 17)
| # | Name | Criterion |
|---|---|---|
| T1 | Bedrock II | 5,000 correct at T3+ |
| T2 | Diamond Unit | Unit rank Diamond |
| T3 | Frontier Hundred | 100 Tier 5 questions first-try correct |
| T4 | Hundred Straight | 100 consecutive first-try correct at T4+ |
| T5 | Tier Six | Fully solve a monthly Tier 6 problem (all milestones) |
| T6 | Half-Year | 182-day daily-problem streak |
| T7 | Unit Sweep | All three Section Challenges of a unit at average outcome ≥ 0.9 |
| T8 | Diamond Mind | Every response skill at Diamond |
| T9 | Year Diamond | Both units of a year (1–2 or 3–4) at unit rank Diamond |
| T10 | Perfect Year | A perfect Unit Quiz in both units of a year |
| T11 | Grand Prover | 150 free-response answers at 100% |
| T12 | Top of the Month | Finish a calendar month #1 on the course θ leaderboard |
| T13 | 🔒 Grandmaster Opening | Reach Diamond in a skill within 20 questions of first opening it |
| T14 | 🔒 Contrapositive | Diamond in a skill while every one of its prerequisites is below Gold |
| T15 | 🔒 Fractal | Every skill, section, and unit of a year at the same rank (Platinum or higher) at once |
| T16 | 🔒 Show Your Working | Solve every daily problem of a week first-try and post a solution in each one's discussion |
| T17 | Hall of Fame | Hold a Diamond card from every era |

#### Vibranium (250 pts, 14)
| # | Name | Criterion |
|---|---|---|
| V1 | Course Diamond | Course rank Diamond |
| V2 | Ten Thousand | 10,000 correct at T3+ |
| V3 | Frontier Five Hundred | 500 Tier 5 questions correct |
| V4 | Triple Six | Fully solve 3 monthly Tier 6 problems |
| V5 | Orbit | 365-day daily-problem streak |
| V6 | Two Hundred Straight | 200 consecutive first-try correct at T4+ |
| V7 | Challenge Master | Every Section Challenge in the course at average outcome ≥ 0.9 |
| V8 | Diamond Everywhere | Every skill in the course at Diamond simultaneously |
| V9 | 🔒 Flawless Frontier | 25 consecutive Tier 5 questions first-try correct |
| V10 | 🔒 Lone Wolf | The only user to fully solve that month's Tier 6 problem |
| V11 | 🔒 QED | 15 consecutive free-response answers at 100% |
| V12 | 🔒 Unblemished | A calendar week with ≥ 100 questions, at least half T4+, every one first-try correct |
| V13 | 🔒 Speed of Thought | Fully solve a monthly Tier 6 problem within 72 hours of release |
| V14 | The Complete Archive | Complete every era set |

#### Solarium (600 pts, 5)
| # | Name | Criterion |
|---|---|---|
| S1 | Six Suns | Fully solve 6 consecutive monthly Tier 6 problems |
| S2 | Five Hundred Straight | 500 consecutive first-try correct at T4+ |
| S3 | Total Mastery | Every skill and every response skill at Diamond, and every Section Challenge swept (all first-try) |
| S4 | 🔒 Diamond Hands | Hold Diamond in every course skill continuously for 90 days |
| S5 | 🔒 One Shot | Fully solve a monthly Tier 6 problem with a single submission |

#### Antimatter (1500 pts, 3)
| # | Name | Criterion |
|---|---|---|
| A1 | Annihilation | Fully solve 12 consecutive monthly Tier 6 problems |
| A2 | 🔒 Event Horizon | Reach the θ cap of 2300 in any skill |
| A3 | 🔒 Annus Mirabilis | A calendar year in which every daily problem is solved first-try and every monthly problem is fully solved |

Thresholds are starting values. Tune them after Phase 1 testing, keeping each tier's intended feel.

### 12.2 Leaderboards
Group-wide boards:
- achievement points;
- course θ / rank;
- daily streak, per course;
- monthly Tier 6 scores, per course and year group;
- problems done: total, this week, today;
- **XP and global level** (§12.4): all time, this month and this week;
- **Elo per game mode** (§15.7): Change of State, Divide, Dare and Race;
- Race personal bests (§15.5);
- cards collected (§13.7);
- **lifetime Lemmas** (`lemmasEarned`, not the spendable balance) and **Axioms proven**, shown by the highest Axiom's name (§13.6).

**Implementation (Phase 1).** Each student has one `publicProfiles/{uid}` document holding everything the boards and profile pages show: display name, XP, activity counters (problems total, today and this week; XP this week and this month, by Perth day, Monday-start week and month), daily streaks per course (current, best, last solved), earned achievement ids and points per course, and per course the course rank and θ, started skills' and response skills' rank and θ, and the roll-up ranks.
- **Writes:** changes collect in the browser and are saved together 15 seconds after the last one (and when the page is hidden), in one batch with the private counters on `users/{uid}`. A run of answers costs one write, not one per answer. Each course is also refreshed once per tab session when its map opens, so older progress appears. Anonymous test accounts stay off the mirror.
- **Reads:** the boards and every profile page share one read of the collection, cached for five minutes per tab (memory and sessionStorage); **Refresh** re-reads. Boards are sorted in the browser; ties share a position; a student with nothing on a board isn't listed. The top 100 show, plus the student's own row if lower.
- Boards now: XP and level (all time, this month, this week), course rank (rank, then score), achievement points, problems done (total, this week, today), daily streak per course (alive while the last solve was today or yesterday), cards collected, lifetime Lemmas and Axioms (§13.10). Each monthly problem has its own board on its page (§8.6). Elo and Race boards arrive with those features.

### 12.2a Bans (implemented)
The owner can ban a student who cheats or abuses the site from **monthly problems and leaderboards**.
- **Setting one:** `/admin/bans` (linked from Settings for the owner, and as **Ban** on each record on the moderation page): find the student by name, then ban them to the **end of the year** (Perth time; the second-offense rule, §8.6), to a chosen day, or with **no end**. **Change** and **Lift** work at any time; ended bans stay listed until removed.
- **Storage:** `bans/{uid}`: when it was set, when it ends (`until`, ms; null for no end) and who set it. Only the owner (or an `admin` claim) writes them; every signed-in student reads them. A ban is in force until `until`.
- **Monthly problems:** `firestore.rules` refuses a banned student's monthly record and submissions, so nothing they send is saved. Their page shows **Banned from monthly problems until 31 Dec 2026** in place of the answer card.
- **Leaderboards:** the shared read of the public profiles (§12.2) reads the bans with it and leaves banned students off every board, the monthly boards included, so they also lose their board positions on their profile and can't earn board achievements (Top of the Month). Their own boards page shows **Banned from leaderboards until …**. Their progress, XP and profile are otherwise untouched.
- A failed read of the bans (offline) bans no one in the app; the rules still hold.

### 12.3 Profile page
A public profile shows:
- profile picture (uploaded, and checked by Sightengine before anyone sees it, or else the first letter of the name on the level tier's color, [`change-of-state.md`](change-of-state.md) §11.1), display name, global level and tier badge (§12.4);
- course ranks, plus the tech tree as a read-only view;
- response-skill ranks;
- achievements, earned and secret;
- Elo per game mode, current and peak (§15.7);
- leaderboard positions;
- with the economy (§13): banner, framed picture, framed name, equipped title, the 3-card showcase, the card collection (read-only), and the Axioms proven (§13.11).

Phase 1: `/profile/<uid>` (**Profile** in the header, at every width, links to your own) shows name, level, tier and XP; problems, daily streak in each course, and achievement points; position on every board; per course the course rank, response-skill ranks and the tech tree read-only (under **Tech tree**); and earned achievements, secret ones marked. Elo arrives in Phase 3.

### 12.4 Global level
One account-wide **level**, earned with **XP** from almost everything a student does. It scales slowly: an hour gets a new student a few levels, while **level 500+ is reachable by determined students**, roughly 670 hours of activity over an ATAR career. There is no level cap.

**Level curve.**
- The XP needed to go from level L to L + 1 is **101 + 2L**, plus an **early extra** below level 50: 60 at level 1, shrinking evenly to 0 at level 50 (each level's extra rounded to a whole number). New students earn much faster than the long-run rate (first-visit, first-read, rank-up and daily bonuses all come early), so without it the first levels came every few minutes; with it, level 1 → 2 costs 163 XP, about **10 minutes** of early play, and costs rise to 200 by level 49. From level 50 the curve is unchanged.
- So the total XP needed to reach level L is **(L − 1)(L + 101)** plus the early extras of levels 1 to L − 1 (1,500 in all from level 50 on).
- The hours below assume about **450 XP per hour** of typical practice (tunable), up from 400 after question XP was rebalanced by solve time; the curve didn't change.

**Level tiers** use the same ladder as ranks and achievements, with Unranked called **Basic** here. The tier designs match the rank and achievement visuals (§12.1).

| Tier | Levels | Total XP to reach | ≈ Hours |
|---|---|---|---|
| Basic | 1–9 | 0 | 0 |
| Bronze | 10–24 | 1,495 | 3.3 |
| Silver | 25–49 | 4,127 | 9.2 |
| Gold | 50–99 | 8,899 | 20 |
| Platinum | 100–149 | 21,399 | 48 |
| Diamond | 150–199 | 38,899 | 86 |
| Ruby | 200–299 | 61,399 | 136 |
| Tanzanite | 300–399 | 121,399 | 270 |
| Vibranium | 400–499 | 201,399 | 448 |
| Solarium | 500–749 | 301,399 | 670 |
| Antimatter | 750+ | 638,899 | 1,420 |

**XP sources** (starting values, tunable):

| Activity | XP |
|---|---|
| Resolve a practice, quiz or challenge question | Correct: Tier 1 → 1, Tier 2 → 5, Tier 3 → 20, Tier 4 → 65, Tier 5 → 150, × the outcome (so a later attempt pays less), never below the effort XP or 1. Wrong or given up (effort): a tenth of the correct XP, rounded down (0, 0, 2, 6, 15) |
| Free-response marked | Tier 1 → 5, Tier 2 → 18, Tier 3 → 45, Tier 4 → 150, Tier 5 → 375, × rubric score; a fifth of that within 30 days of the last XP for the question |
| Read a tutorial (first time per skill; re-reads earn 0) | 27, once the end is reached **and** the page has been in view for the tutorial's reading time at 600 words a minute (maths counts as one word, diagrams none), so scrolling straight to the end earns nothing |
| Finish a section quiz / unit quiz | +33 / +67 bonus |
| Finish a Section Challenge | +133 bonus |
| Solve the daily problem | 20 + ⅔ × 10 × tier, rounded (on the first solve of each day's problem, per year group; solved means 100%, auto-marked or written) |
| Score a monthly Tier 6 milestone (accepted in full) | 67 per milestone |
| Reach a rank in a skill for the first time | Bronze 13, Silver 27, Gold 80, Platinum 240, Diamond 400. A response skill pays a third (4, 9, 27, 80, 133): every question feeds all four. A rank lost and regained doesn't pay again. The result row lists the rank-ups in an answer's XP |
| Earn an achievement | ⅔ × 4 × its points, rounded |
| Play a Change of State game, Campaign or Live | 67, plus 33 for first place |
| Play a Divide or Dare game | Easy 27, plus 13 for a win. Hard 67, plus 33 for a win |
| Play a Race game | 13, plus 7 for a win |
| Post a solution in a discussion | 13 (max 3 a day) |
| An error report confirmed by the owner (§11.4) | 33 |
| First visit of the day | 13 |

**Rules.**
- **Harder questions pay more XP per minute.** From the usual solve times (§4), a correct answer pays about 4 XP a minute at Tier 1, 5 at Tier 2, 5.7 at Tier 3, 6.5 at Tier 4 and 7.5 at Tier 5 (written answers likewise), and rank-ups pay most at Platinum and Diamond, which only Tier 4–5 solves unlock. Challenging yourself is always the faster way to level. Hard work is never punished.
- **Repeats (implemented):** within 30 days of the last XP for a question, an auto-marked question answered again with **the same numbers and words** earns nothing, and with **a different variant or word pick** earns half; a written question answered again earns **a fifth**, whatever the numbers. After 30 days, full XP again. A question with one fixed form has one generation. A resubmission is the same answer, not a repeat: it pays once, on the kept score. A tutorial pays once.
- **Daily caps on quick or social sources:** discussion posts as above, and Race XP for at most 10 games a day.
- XP never decreases.

**Display.**
- The level and tier badge show next to **Profile** in the header, and next to the student's name on profiles, in lobbies and on leaderboards.
- A level-up shows a small toast. Reaching a new tier opens a **full-screen celebration** that stays until it's dismissed.
- **High tiers look like rewards.** Basic to Diamond use calm gems in the rank colors. The tiers above escalate:
  - **Ruby:** faceted, with a passing shine.
  - **Tanzanite:** shimmering facets and a twinkling star.
  - **Vibranium:** a moving metallic sheen and a pulsing glow.
  - **Solarium:** a radiant sun with turning rays.
  - **Antimatter:** a black core inside a swirling iridescent ring, with orbiting motes and a deep-space celebration.

  From Ruby up, the level number and progress bar also take on the tier's material. All motion respects reduced-motion settings. A preview of every tier is at `/dev/tiers`.
- XP has its own **leaderboard** (§12.2): all time, this month and this week.

**Storage.** Total XP lives on `users/{uid}` and is mirrored to `publicProfiles/{uid}` for leaderboards (§12.2: batched, not per answer). Practice XP is computed client-side, so it falls under the accepted client-side trust risk (§19). Competitive XP is awarded by the Worker.

---

## 13. Lemmas, theorems and packs (implemented)

A second, **spendable** layer on top of XP. XP measures lifetime effort and never goes down. **Lemmas** are earned alongside it (plus passive **Research** from institutes) and spent on **theorems** (an incremental upgrade tree), **packs** of collectible cards, and cosmetics. Achievements at Tanzanite and above also unlock **titles**.

**Rules** (all follow from §1.2 and §12.4)
- **Earned mostly by doing.** Almost every Lemma comes from an action that already earns XP. Lemmas inherit XP's repeat rules and daily caps, so nothing can be farmed that XP doesn't already allow. The one passive source, **Research**, starts slow and grows into a real alternative. Around 200 hours in, a day of Research earns about what an hour of practice does. By 400 hours a day of it is worth about 30 hours of practice, and Conjectures keep it growing long after that. Practice also speeds Research up directly, through the **Time Warp**.
- **Never touches learning.** Nothing bought, won or collected changes θ, ranks, gates, marking or question selection, and nothing gives hints.
- **Nothing decays or expires, and offline progress needs no collecting.** Research has no cap and no collect button: it is credited when the app loads, so being away never loses anything and coming back at a set time never gains anything. There are no limited-time offers and no shop rotation. What a student has earned only goes down when they spend it. (Milestones are different: a reached Axiom is **claimed** with a click, and upgrades are bought, §13.6.)
- **Nothing steers the student.** No upgrade pays more for one skill, section or unit than another.
- **No real money.** Lemmas, packs and cosmetics are never sold, and can't be traded or cashed out.
- **Can be hidden.** **Settings › General › Show rewards** unchecked hides the whole economy for that student: the header count and **Lemmas** link, the hub, the result-row ∴ chip and Time Warp line, breakdown tooltips, and pack, Axiom and Conjecture celebrations. Equipped cosmetics and titles still render, for them and for others. Earnings, Research and pack grants still accrue.

### 13.1 Lemmas (∴)
- **Base:** each XP award also pays the same number of Lemmas, before multipliers: Lemmas = (XP + flat bonuses) × source multiplier × global multiplier.
- **Shown** next to the level badge in the header and as **+48 ∴** in the result row, on the same line as **+XP** (§16.4). The icon is labeled "Lemmas" for screen readers. Header behavior, tooltips and breakdowns are in §13.11.
- **SI notation, never scientific notation:**
  - Below 1,000, amounts show in full: **850 ∴**, "850 lemmas".
  - From 1,000 up they take an SI prefix, with three significant figures: **100 kilolemmas**, **4.56 megalemmas**, **12.3 gigalemmas**.
  - Where space is tight (header, result panel, buttons), the short form is used: **100 k∴**, **4.56 M∴**.
  - Prefixes run kilo (k, 10³), mega (M), giga (G), tera (T), peta (P), exa (E), zetta (Z), yotta (Y), ronna (R), quetta (Q, 10³⁰). Past that the number keeps growing in quettalemmas.
  - **Tooltips** (hover, focus or long-press) on any short form show the long name at the same three significant figures: **4.56 M∴** → "4.56 megalemmas". Exact digits are never shown.

### 13.2 Theorems (the upgrade tree)
Theorems are bought with Lemmas and have levels. Level n + 1 costs **base × growth^n**. They form a small dependency graph (the *proof tree*), drawn as a hand-placed diagram (§13.11); a theorem unlocks once its prerequisites are proven.

| Theorem | Boosts | Per level | Base cost | Growth | Requires |
|---|---|---|---|---|---|
| Successor Function | Resolved questions | +⁴⁄₃ ∴ flat per question per level, rounded (two thirds of the earlier +2) | 50 | 1.15 | — |
| Distributive Law | Quiz, unit quiz, and Challenge bonuses | +10% | 200 | 1.15 | Successor Function 5 |
| Geometric Series | Daily problem | +1% × (1 + r + r² + … + r^(k−1)), r = 0.95, k = days solved ever (approaches +20%) | 300 | 1.15 | Successor Function 5 |
| Intermediate Value Theorem | Rank-ups (skills and response skills) | +15% | 400 | 1.15 | Distributive Law 3 |
| Euler's Identity | Achievements | +15% | 500 | 1.15 | Intermediate Value Theorem 3 |
| Binomial Theorem | Games (Phase 3; "Not available yet" until then) | +10% | 500 | 1.15 | Distributive Law 3 |
| Harmonic Series | All active sources | +0.5% × Hₙ, n = questions resolved ever | 1,000 | 1.2 | Geometric Series 5 |
| Pigeonhole Principle | Duplicate cards | +25% Lemmas per duplicate | 300 | 1.15 | — |
| Law of Large Numbers | Packs | Both pack guarantees come 5% of their base sooner (max level 10: Diamond 80 → 40, Platinum 10 → 5) | 2,000 | 2 | Pigeonhole Principle 5 |
| Golden Ratio | All sources | +6.18% | 5,000 | φ ≈ 1.618 | Harmonic Series 10 |
| Recurrence Relation | Research | +10% | 1,000 | 1.3 | Pigeonhole Principle 3 |

- Geometric Series and Harmonic Series grow with **counts that only go up** (days solved, questions resolved), so their bonuses never fall back.
- Each theorem's card shows its statement in one line of maths (e.g. Hₙ = 1 + ½ + ⅓ + … + 1/n), as flavor and as a tiny bit of learning.

### 13.3 Research (passive)
Research comes from **institutes**: one per era, bought with Lemmas and staffed by that era's cards. Like theorems, the (n + 1)th copy of an institute costs **base × 1.15ⁿ**. Each institute unlocks once one of the one before it is built.

| Institute | Era | Base cost | Output per copy (∴/day) |
|---|---|---|---|
| Academy | Antiquity | 2 k | 2.5 |
| House of Wisdom | Golden Age | 30 k | 20 |
| Observatory | Renaissance | 450 k | 160 |
| Learned Society | Enlightenment | 6.75 M | 1.28 k |
| Polytechnic | Steam Age | 101 M | 10.2 k |
| Research Institute | Machine Age | 1.52 G | 81.9 k |
| Particle Accelerator | Space Age | 22.8 G | 655 k |

- **Cards staff their era's institute, in limited slots.** Each institute has **staff slots**, and the student chooses which of that era's cards fill them (§13.11), so placing a rare card is a decision that feels good.
  - **Boost per slotted card:** Silver +2%, Gold +6%, Platinum +15%, Diamond +30% of that institute's output. A foil card doubles its own boost. These were raised (from 2, 5, 10 and 25%) when packs went to 3 cards.
  - **Slots grow with copies built:** **1 slot per copy**, so the first copy opens 1 slot and each copy after it 1 more, up to **12 slots** (half a set) at the 12th copy. The cap keeps the rarest cards competing for room: a set's Diamonds and Platinums alone fill about 9 slots, leaving 3 for the best Golds.
  - **Why this schedule:** it was fitted with `scripts/economy_sim.py` to the calibration targets below. With a slot only every second copy, a day of Research at 400 hours would be worth about 10 hours of practice instead of 20, because a newly built institute starts with 1 copy and its era's packs have only just unlocked (§13.7). Above 12, a higher cap moves Rank-into-Rank by less than 10 hours.
  - A card fills one slot at most. **Unslotted cards give nothing to Research**; collecting still counts toward set completion (its corollary and frame) and the Cards collected board.
  - A new card never replaces a slotted one by itself.
- **Time Warp.** Every 600 XP earned (about 1.5 active hours of practice) instantly credits **12 hours of Research** at the current rate.
  - It inherits XP's repeat rules and daily caps, so it rewards practice and can't be farmed.
  - Over a day, Research comes to about (1 + ½ × hours played) days' worth. Students who practice more keep pace in active hours, not just in calendar time.
  - Shown as a meter in the hub summary (**Time Warp 420 / 600 XP**), and in the result row of the answer that fires it: **Time Warp +12 h, +5.4 k∴** (§13.11).
- **Other boosts:** Conjectures (below), Recurrence Relation, Golden Ratio, corollaries and Axioms all apply to Research. The question-specific theorems (Successor Function, Harmonic Series and so on) don't.
- **Calibration targets** for the early and middle game, for a typical student who plays about 0.75 hours a day (500 hours over two years, §12.4).
  - **Ratio:** one day of Research, Time Warp included, ÷ one active hour of practice.
  - **The simulated student** saves for whatever adds the most Lemmas per Lemma spent. The model is `scripts/economy_sim.py`: run it to print these tables, or with `fit` to refit the Axiom thresholds after changing a value.
  - **Included:** Axioms, Conjectures, the Time Warp, staff slots, era pack unlocks and **bought packs** (§13.7): the student buys packs, a tenth of an era's packs at a time, whenever they add the most Research per Lemma.
  - **Assumed:** free packs from level tiers, plus about 0.15 packs per active hour from Section Challenges and achievements and 0.5 a week from Full Weeks; the best cards held filling each institute's slots; and Axioms proven as soon as they're reached.

  | Hours played | Practice (∴/hour) | Research (∴/day) | Ratio | Axioms | Conjectures |
  |---|---|---|---|---|---|
  | 100 | 3.45 k | 85 | 0.02 | 4 | 0 |
  | 200 | 5.81 k | 4.90 k | 0.8 | 6 | 0 |
  | 300 | 8.54 k | 29.2 k | 3.4 | 8 | 0 |
  | 400 | 13.4 k | 260 k | 19 | 10 | 0 |
  | 500 | 18.4 k | 646 k | 35 | 13 | 0 |
  | 600 | 32.1 k | 1.43 G | 45,000 | 16 | 3 |
  | 700 | 79.4 k | 630 T | 7.9 billion | 18 | 9 |

  - **Early game:** practice is how Lemmas are earned.
  - **Around 250 hours:** a student who skips a day loses little, because Research already out-earns their typical 45 minutes of practice.
  - **From about 500 hours:** a day of Research equals about 35 hours of practice, so Lemmas stop being a constraint.
  - **From about 500 hours:** Conjectures take over. Each one multiplies Research by 2.5 and helps pay for the next, so growth compounds through the large cardinals.
- **The end goal: Rank-into-Rank after about 1.5 years of 1.5 hours a day** (about 800 active hours). The Axiom thresholds are fitted to that student's curve, bought packs included (refitted after XP and Lemma gains were cut to two thirds). Every hour figure in this section counts **active hours** (time spent practicing); Research also accrues by calendar day.

  | Play per day | Rank-into-Rank (active hours) | Calendar time |
  |---|---|---|
  | 45 minutes | about 630 | 2.3 years |
  | 1.5 hours | about 800 | 1.5 years |
  | 3 hours | about 980 | 0.9 years |

  Playing more gets there sooner on the calendar but takes more active hours, because there are fewer days for Research to run. The Time Warp keeps that gap small.
- **Crediting:** in whole hours, whenever the app next loads. There's no cap and no collect button. Elapsed time comes from Firestore server timestamps, so changing the device clock gains nothing.
- **Shown** as a chip on the Lemmas page: **Research 11.5 k∴/day**.

### 13.4 Conjectures (the long-term Research boost)
Conjectures are famous problems that the student's institutes "prove", one at a time, in order.
- **Cost:** each is bought with Lemmas. The first costs **50 M**, and each one after costs **10×** the last.
- **Effect:** each proven Conjecture **multiplies Research by 2.5**, permanently. The multipliers stack (×2.5, ×6.25, ×15.6, …).
- **Why the numbers work:** costs grow 10× while Research grows only 2.5×, so each Conjecture takes longer to reach than the one before. Growth compounds without running away, and the large cardinals arrive spread out rather than all at once.
- **Shown:** the Conjectures list shows every entry with its cost, its statement in one plain line, and when and by whom it was really proved. Proven ones carry a **Proved** chip.
- **The last two are the very end of the ladder**, after Rank-into-Rank: at 1.5 hours a day, about 1,170 and 1,670 active hours. The Riemann Hypothesis was proved only in November 2026, and P versus NP is still open: in Intellectify, Research can settle it; in the real world, nobody has.

| # | Conjecture | Cost | Statement | Really proved |
|---|---|---|---|---|
| 1 | Bertrand's Postulate | 50 M | For every n > 1 there's a prime between n and 2n | 1852, Chebyshev |
| 2 | Prime Number Theorem | 500 M | The number of primes up to x is about x / ln x | 1896, Hadamard and de la Vallée Poussin |
| 3 | Weil Conjectures | 5 G | Counting solutions of polynomial equations over finite fields obeys a Riemann Hypothesis of its own | 1960–1974, Dwork, Grothendieck, and Deligne |
| 4 | Four Color Theorem | 50 G | Every map can be colored with four colors so no neighbors match | 1976, Appel and Haken |
| 5 | Mordell Conjecture | 500 G | A curve of genus 2 or more has only finitely many rational points | 1983, Faltings |
| 6 | Fermat's Last Theorem | 5 T | aⁿ + bⁿ = cⁿ has no positive whole-number solutions for n > 2 | 1994, Wiles (with Taylor) |
| 7 | Kepler Conjecture | 50 T | No packing of equal spheres is denser than the grocer's stack | 1998, Hales |
| 8 | Catalan's Conjecture | 500 T | 8 and 9 are the only consecutive perfect powers | 2002, Mihăilescu |
| 9 | Poincaré Conjecture | 5 P | Every simply connected, closed 3-manifold is a 3-sphere | 2003, Perelman |
| 10 | Weak Goldbach Conjecture | 50 P | Every odd number greater than 5 is a sum of three primes | 2013, Helfgott |
| 11 | Riemann Hypothesis | 500 P | Every nontrivial zero of ζ(s) has real part ½ | 2026, Alpöge (with AI; formally verified in Lean) |
| 12 | P versus NP | 5 E | Is every problem whose answer can be checked quickly also quick to solve? | Open |

### 13.5 Corollaries (free, automatic, permanent)
Corollaries follow from what a student has already done. They are added together into one global factor.
- Each achievement earned: +(points ÷ 10)%, so +1% for Platinum and +150% for Antimatter.
- Each level tier reached (§12.4): +5%.
- Each completed era set (below): +10%.

### 13.6 Axioms (milestones)
Axioms are **milestones of lifetime Lemmas earned**, starting at 10 kilolemmas. Spending never takes one away, and nothing resets.
- **Reached, then proven.** Crossing a threshold makes the Axiom *reached*. The student **claims** it with **Prove** in the hub (free: it spends nothing), and only then does it apply. A reached Axiom waits indefinitely; nothing is lost by claiming late, but its bonus doesn't apply until then. Several reached at once are claimed together (**Prove 3**, §13.11).
- **Each Axiom gives, once proven:** +5% to all sources (practice and Research) permanently, plus **3 to 5 cosmetics**, which can't be bought or found in packs.
  - **The first is themed on the Axiom** (the Cosmetic column below). The rest aren't about the Axiom at all, just good-looking pieces: banners, keypads, celebrations, node themes, Lemma icons and name ornaments, richer the higher the Axiom (3 each for ZFC, 4 or 5 for the large cardinals). The full lists are in `content/economy.yaml`.
  - **Some also unlock a color** (§13.8): Specification, Replacement and Choice, and every large cardinal from Mahlo up.
  - Mahlo's extras include the **Quantifier ∴** Lemma icon: ∀ turns into ∃ and back, the quantifiers of higher-order logic.
- **Some Axioms also give a title** (see Titles).
- **Spacing:**
  - **Fitted to a curve:** thresholds follow the growth curve of a student who plays 1.5 hours a day (bought packs included), so that Rank-into-Rank arrives after about 1.5 years. They were refitted after XP and Lemma gains were cut to two thirds; Research wasn't changed.
  - **The nine ZFC axioms** (7 k to 7 M) spread over the first 390 or so active hours, starting with an early taste about 15 hours in.
  - **The nine large cardinals** (15 M to 700 T) then arrive about every 25–60 active hours, up to Rank-into-Rank at about 800. Conjectures carry students through them.
- **Display:** the hub summary shows the next Axiom and its progress, e.g. **Union 440 k∴ / 500 k∴**; once reached it becomes a **Prove Union** button (§13.11).
- **Statements:** each Axiom's card shows its statement in one plain line, as flavor and a glimpse of set theory.
- **The "≈ Hours" column** is the simulation's estimate in **active hours** for a student playing 1.5 hours a day. At 45 minutes a day the late Axioms come sooner in active hours (Rank-into-Rank at about 650).

| # | Axiom | At | ≈ Hours | Statement | Cosmetic | Title |
|---|---|---|---|---|---|---|
| 1 | Extensionality | 7 k | 14 | Sets with the same elements are equal | **Venn** banner: two circles slide together and become one | — |
| 2 | Regularity | 20 k | 26 | Every nonempty set has an element disjoint from it, so there's no endless ∈-descent | **Well-Founded** node theme: the tech tree stands on a drawn ground line, with roots under the first skills | — |
| 3 | Specification | 50 k | 45 | Any definable property carves a subset out of a set | **Set-Builder** keypad skin: keys framed like { x ∣ … }, with a fine sieve texture | — |
| 4 | Pairing | 150 k | 82 | For any a and b, {a, b} is a set | **Pair** celebration: two sparks spiral together into one | — |
| 5 | Union | 500 k | 156 | The members of a set's members form a set | **Union** banner: many small sets drift together into one | — |
| 6 | Replacement | 700 k | 183 | The image of a set under a definable function is a set | **Image** celebration: each symbol of the answer maps, one to one, onto a star | — |
| 7 | Infinity | 1.5 M | 250 | There is an infinite (inductive) set | **∞ Lemma icon**: the ∴ in the header becomes a slowly tracing ∞ | Inductive |
| 8 | Power Set | 3 M | 315 | Every set has a set of all its subsets | **Hasse** node theme: tree edges drawn as the lattice of a power set | — |
| 9 | Choice | 7 M | 390 | Every family of nonempty sets has a choice function | **Banach–Tarski** celebration: a sphere splits into pieces that reassemble into two | Well-Ordered |
| 10 | Inaccessible | 15 M | 448 | A cardinal that unions and power sets of smaller ones can never reach | **Unreachable** banner: a ladder of ℵ's climbing out of view | Inaccessible |
| 11 | Mahlo | 30 M | 501 | Inaccessible, with inaccessibles below it so common they form a stationary set | **Stationary** keypad skin: the keys hold still while a field of stars turns behind them | — |
| 12 | Weakly Compact | 50 M | 540 | Inaccessible, and every tree of its height with small levels has a full-length branch | **Tree Property** node theme: one unbroken branch glows, the longest chain of prerequisites inside a section | — |
| 13 | Measurable | 70 M | 567 | Carries a two-valued measure: a κ-complete nonprincipal ultrafilter | **Ultrafilter** celebration: light pours down through a funnel of nested sets | Measurable |
| 14 | Strong | 150 M | 621 | The universe embeds into inner models that agree with it up to any chosen rank | **Embedding** profile banner: the profile shows a smaller faithful copy of itself inside | — |
| 15 | Woodin | 500 M | 658 | Infinitely many of them make every projective game determined | **Determinacy** keypad skin: keys light alternately, like moves in an infinite game | — |
| 16 | Supercompact | 3 G | 708 | Embeddings whose targets are closed under sequences of any chosen length | **Supercompact** node theme: the whole tree folds into a single point and unfolds when the map opens | — |
| 17 | Huge | 150 G | 756 | An embedding whose target is closed under sequences as long as the image of its critical point | **Huge** celebration: the celebration fills the whole screen | Huge |
| 18 | Rank-into-Rank | 700 T | 801 | A rank of the universe embeds into itself: one step short of what Kunen proved inconsistent | **Edge** name ornament: a hairline of light flickers along the name's edge | Edge of Consistency |

### 13.7 Packs and cards
Cards are scientists, mathematicians and philosophers, sorted into **era sets**. A pack holds 3 cards from one era.

**Eras.** A person sits in the era of their major work, not their birth. The Space Age starts in 1955, with the postwar turn toward postmodernism and the counterculture. The sets (first draft, `content/cards/`; rarities are the owner's call):

| Pack | Years | Diamond | Platinum | Gold | Silver |
|---|---|---|---|---|---|
| Antiquity Pack | to 500 | Pythagoras, Socrates, Plato, Aristotle, Euclid, Archimedes | Thales of Miletus, Confucius, Hippocrates of Kos, Eratosthenes, Claudius Ptolemy, Galen, Diophantus of Alexandria | Democritus, Zeno of Elea, Epicurus, Apollonius of Perga, Hipparchus, Aryabhata | Heraclitus, Eudoxus of Cnidus, Aristarchus of Samos, Hero of Alexandria, Liu Hui, Hypatia |
| Golden Age Pack | 500–1400 | Brahmagupta, Muhammad ibn Musa al-Khwarizmi, Ibn Sina (Avicenna), Leonardo of Pisa (Fibonacci), Thomas Aquinas | Ibn al-Haytham (Alhazen), Omar Khayyam, Ibn Rushd (Averroes), Moses Maimonides, Abu Rayhan al-Biruni, Bhaskara II | Boethius, Abu Bakr al-Razi (Rhazes), Abu Nasr al-Farabi, Nasir al-Din al-Tusi, William of Ockham, Ibn Khaldun | Abu Yusuf al-Kindi, Thabit ibn Qurra, Anselm of Canterbury, Shen Kuo, Yang Hui, Nicole Oresme, Madhava of Sangamagrama |
| Renaissance Pack | 1400–1650 | Leonardo da Vinci, Nicolaus Copernicus, Galileo Galilei, René Descartes | Johannes Kepler, Pierre de Fermat, Francis Bacon, Niccolò Machiavelli, Andreas Vesalius, William Harvey | Tycho Brahe, Gerolamo Cardano, François Viète, John Napier, Michel de Montaigne, Desiderius Erasmus, Paracelsus | Regiomontanus, Niccolò Tartaglia, Simon Stevin, William Gilbert, Giordano Bruno, Marin Mersenne |
| Enlightenment Pack | 1650–1800 | Isaac Newton, Gottfried Wilhelm Leibniz, Leonhard Euler, Immanuel Kant | Blaise Pascal, John Locke, Baruch Spinoza, David Hume, Joseph-Louis Lagrange, Pierre-Simon Laplace, Antoine Lavoisier | Thomas Hobbes, Christiaan Huygens, Robert Boyle, Carl Linnaeus, Jean-Jacques Rousseau, Adam Smith, Edward Jenner | Robert Hooke, Antonie van Leeuwenhoek, Jacob Bernoulli, Abraham de Moivre, Émilie du Châtelet, Voltaire, Benjamin Franklin |
| Steam Age Pack | 1800–1880 | Carl Friedrich Gauss, Charles Darwin, James Clerk Maxwell, Louis Pasteur, Karl Marx | Michael Faraday, Augustin-Louis Cauchy, Évariste Galois, Bernhard Riemann, Gregor Mendel, Georg Wilhelm Friedrich Hegel, Dmitri Mendeleev | Joseph Fourier, John Dalton, William Rowan Hamilton, George Boole, John Stuart Mill, Søren Kierkegaard, Arthur Schopenhauer | Sophie Germain, Niels Henrik Abel, Nikolai Lobachevsky, Charles Babbage, Ada Lovelace, Florence Nightingale, Joseph Lister |
| Machine Age Pack | 1880–1955 | Albert Einstein, Marie Curie, Friedrich Nietzsche, Sigmund Freud, Alan Turing, Richard Feynman, Jean-Paul Sartre | Georg Cantor, Henri Poincaré, David Hilbert, Max Planck, Ernest Rutherford, Niels Bohr, Werner Heisenberg, Kurt Gödel, John von Neumann, Francis Crick | Erwin Schrödinger, Emmy Noether, Srinivasa Ramanujan, Bertrand Russell, Ludwig Wittgenstein, Claude Shannon, Karl Popper, Simone de Beauvoir | Gottlob Frege, Alexander Fleming, Nikola Tesla, Paul Dirac, Rosalind Franklin, John Nash |
| Space Age Pack | 1955 on | Stephen Hawking, Gilles Deleuze, Noam Chomsky, Michel Foucault | Alexander Grothendieck, Roger Penrose, Andrew Wiles, Tim Berners-Lee, Thomas Kuhn, Jacques Derrida | Chien-Shiung Wu, Benoit Mandelbrot, Paul Erdős, Hannah Arendt, John Rawls, Daniel Kahneman, Terence Tao, Grigori Perelman, Rachel Carson, Jean-François Lyotard | Grace Hopper, Dorothy Hodgkin, Jonas Salk, Peter Higgs, John Horton Conway, Maryam Mirzakhani, Carl Sagan, Jane Goodall |

**Content rules**
- Cards live in `content/cards/<era>.yaml` (format in `content/cards/README.md`), with: id, name, born and died (or the year they flourished, when neither is known; approximate dates are marked), the year of their **major work** (which picks the era), fields (Mathematics, Statistics, Computing, Physics, Astronomy, Chemistry, Biology, Medicine, Psychology, Philosophy, Economics, History, Geography, Engineering, Art), rarity, Wikidata id (optional), portrait (see Portraits below), blurb, and related skill ids (optional).
- **Living people are allowed.** Every set mixes mathematics, science and philosophy.
- **Notability first.** Every card is someone notable in their own right. No one is added to balance a set by region or any other quota.
- **Blurb:** at most two sentences on what they did and why it mattered. This is learning content, so full sentences are fine (§16.1). Quotes are used only when the person is known to have actually said them.
- **Related skills** show as chips on the card's detail view (e.g. Euler → the skill on complex exponential form), linking to the skill page. They're information, not a suggestion of what to practice: nothing about a card changes what is served.
  - **Kept current as courses are added.** Related ids may point into any course. The card check fails on an id that no course has, so a renamed or removed skill can't leave a dead chip.
  - **New courses are flagged automatically.** The check also warns about every skill, in any course, whose name or summary mentions a card's person (Pascal's triangle, de Moivre's theorem) when that card doesn't link it yet. Adding a course surfaces its links to add, with no list to remember.
- **Set size:** about 24 cards. The Machine Age is the most crowded, at about 30.
- **Rarity** (the owner's judgment):
  - **Diamond:** profoundly transformed their field *and* is extremely famous (Einstein, Feynman, Turing, Nietzsche, Deleuze, Maxwell). There's no quota; the count per set follows from who qualifies, usually 3–6.
  - **Platinum:** transformed their field, and is well known to anyone who studies it.
  - **Gold:** made a major contribution that lasted.
  - **Silver:** did notable work that is still taught or cited.
- **Portraits** are public domain, CC0, **CC BY** or **CC BY-SA**, or an original illustration. Each keeps its file, source, author and license. Commons' **No restrictions** tag counts as public domain and its **Attribution** tag as CC BY.
  - **Credit:** a CC BY or CC BY-SA portrait shows its author, license and source link in the card's detail view (§13.11). The duotone is a modified version ("Adapted"), and a CC BY-SA portrait's WebP is shared under the same license.
  - **Finding them:** `scripts/find_portraits.py` matches each card to its Wikidata person, takes the portrait Wikidata lists, reads its license on Wikimedia Commons, and sorts the cards into ready, credit, check (a photo of a bust, statue, coin or stamp, or a public-domain claim on a recent photo) and illustrate. Its report is `content/cards/portraits.md`.
  - **Owner decisions** live in `content/cards/portraits/overrides.yaml`: a different Commons file for a card, an image the owner supplies, and the checks the owner has done, each tied to the exact file so a new image is checked again.
  - **Processing:** `scripts/process_portraits.py` downloads each chosen image at a standard Wikimedia thumbnail width, finds the face (OpenCV, or a position set by hand in the overrides), applies the ink wash (§13.11), saves `content/cards/portraits/<id>.webp` and fills in the card's `portrait` field. Cards still waiting on a check are skipped, and faces it can't find are listed for a hand-set position.
  - **Illustrations** fill the gaps, mostly people with no known likeness, in one style that suits the duotone. They aren't AI-generated likenesses of real people.
- **Build checks** (`scripts/verify_cards.py`): dates, era ranges by major work, at least 3 Diamonds and 4 cards of every other rarity per set, blurb length, portrait license and related skill ids.
- **Launch:** all seven eras together. Every set is drafted; portraits are being sourced.

**Era unlocks.** Antiquity packs are available from the start. Each later era's packs unlock with the **first copy of the previous era's institute** (Golden Age packs with the first Academy, Renaissance packs with the first House of Wisdom, and so on), which is also when that era's own institute unlocks (§13.3). Locked eras show as sealed packs with the bare-label condition, e.g. **Build an Academy**.

**Getting packs.** Every pack belongs to one era, fixed when it is granted or bought. Later eras cost more.

| Source | Packs |
|---|---|
| Reaching a level tier (§12.4), in proportion to the XP since the previous tier (Bronze = 1) | Bronze 1, Silver 2, Gold 3, Platinum 8, Diamond 12, Ruby 15, Tanzanite 40, Vibranium 54, Solarium 67, Antimatter 226 |
| Finishing a Section Challenge | 1 |
| Achievement | Platinum 1, Diamond 2, Ruby 3, Tanzanite 5, Vibranium 8, Solarium 12, Antimatter 20 |
| A Full Week of daily problems (Mon–Sun, as in P8) | 1 |
| Buy with Lemmas | A fixed price per era: Antiquity 250 ∴, then 15× more each era (an eighth of that era's institute); `scripts/economy_sim.py` buys them when they're the best value |

**Which era a free pack is.** The source's tier picks it, capped at the latest unlocked era (if the picked era is locked, the latest unlocked one before it):

| Source tier | Era |
|---|---|
| Level tier Bronze or Silver; Platinum achievement | Antiquity |
| Level tier Gold; Diamond achievement | Golden Age |
| Level tier Platinum; Ruby achievement | Renaissance |
| Level tier Diamond; Tanzanite achievement | Enlightenment |
| Level tier Ruby; Vibranium achievement | Steam Age |
| Level tier Tanzanite; Solarium achievement | Machine Age |
| Level tier Vibranium and above; Antimatter achievement | Space Age |
| Section Challenge, Full Week (no tier) | Latest unlocked era |

**Opening**
- **Odds per card:**
  - Cards 1–2: Silver 72%, Gold 20%, Platinum 6.5%, Diamond 1.5%.
  - Card 3, the guaranteed **Gold or better**: Gold 92%, Platinum 6.5%, Diamond 1.5% (the same Platinum and Diamond odds as the others).
  
  The odds table is always shown on the pack screen.
- **Pity:** two guarantees by pack count, each kept per era. Law of Large Numbers shortens both by 5% of their base per level, so they keep the same proportion (halves round to the sooner pack).
  - **Platinum:** a Platinum or better by the **10th** pack of an era without one (5 at most, with Law of Large Numbers 10). A Diamond counts.
  - **Diamond:** a Diamond by the **80th** pack of an era without one (40 at most).
  - A guaranteed card takes the place of card 3. The counters are shown, e.g. "Diamond in ≤ 61, Platinum in ≤ 7".
- **No duplicate Diamonds** until every Diamond in that era has been collected; the roll picks among the missing ones instead.
- **Duplicates** turn into Lemmas: Silver 20, Gold 60, Platinum 200, Diamond 600 (× Pigeonhole Principle).
- **Foil:** 1 card in 25 has a foil finish in its rarity's material. A foil copy of a card already held upgrades that card's finish instead of converting.
- **Rolls are fixed in advance:** each pack's cards come from a seeded hash of the uid, the era and that era's packs-opened count, so reloading can't re-roll a pack. This runs on the client like the rest of practice (§19, risk 4).

**Collection.** One shelf per era, in the hub's **Collection** tab and, read-only, on every public profile. Uncollected cards show as silhouettes with their name, rarity and fields; the portrait, dates and blurb appear once collected. Completing an era set unlocks that era's **profile frame** (which can't be bought) and its corollary. A profile can **showcase** up to 3 cards. Layout and card design are in §13.11.

### 13.8 Cosmetics (Lemma shop)
Bought at fixed prices, and cosmetic only. Every item can be previewed live before buying (§13.11).
- **Keypad skins** for the on-screen keypad (§7.2).
- **Answer celebrations** for correct answers and rank-ups.
- **Profile banners.**
- **Picture frames**, around the round profile picture on profiles. The picture is the student's own, or the first letter of their name on the level tier's color ([`change-of-state.md`](change-of-state.md) §11.1).

  | Picture frame | Design | Price |
  |---|---|---|
  | **Ring** | Two plain rings | 6 k∴ |
  | **Protractor** | Sixty ticks around the edge | 30 k∴ |
  | **Hexagon** | A hexagon around the circle | 120 k∴ |
  | **Scallop** | A rippling edge of twelve lobes | 500 k∴ |
  | **Star** | Sixteen points | 1.5 M∴ |
  | **Satellites** | Three dots in a slow orbit, still with reduced motion | 4 M∴ |

- **Tech-tree node themes.**
- **For Change of State** (with Phase 3): line-up banners, entrances, city styles, victory effects, and betrayal effects ([`change-of-state.md`](change-of-state.md) §11.2).

**Shop designs are simple, elegant geometry** (hexagons, chevrons, rings, outline keys, ripples, bold or dotted paths …) drawn in the student's **color**, so every design suits every color.

**Colors are a separate option from cosmetics.** Each recolors the whole site, light and dark (accent, surfaces, lines and text), and is bought in the Shop's **Colors** tab or unlocked by an Axiom. Colors aren't maths-themed: Forest, Ocean, Rose, Lavender, Sunflower, Teal, Coral, Plum, Slate, Copper, Mint, Crimson, Midnight Blue, and the Axiom colors (Spring, Harbor, Orchid, Glacier, Sunset, Noir, Sakura, Royal, Eclipse). Each is built from a hue, and the build checks every one passes WCAG AA in both modes. Each mode of a color is Light or Dark (Eclipse and Midnight Blue are Dark in both), and difficulty and tier colors (§16.1) use the matching set. **Light mode and dark mode each have their own pick** (Default or any owned color), made in **Shop › Colors** or **Settings › General**; each applies only in its mode, so picking Eclipse for light mode keeps the site dark. Equipping an Axiom's color from its celebration sets it for both. Accounts saved before the split use their one color for both until either pick changes. The hub keeps its archive look whatever the color.

Name frames come only from era sets and picture frames only from the Shop, Axiom cosmetics only from Axioms, and titles only from achievements and Axioms. A few Change of State items come only from playing it.

### 13.9 Titles
- **Every Tanzanite, Vibranium, Solarium and Antimatter achievement unlocks one unique title, and so do six Axioms** (Infinity, Choice, Inaccessible, Measurable, Huge, Rank-into-Rank). Titles can't be bought or dropped, so a title always means its feat.
- A title unlocks the first time its achievement is earned in any course.
- **Shown:** one equipped title under the name on profiles, in lobbies and on leaderboards.
- **Tooltip:** the achievement's name and tier, or the Axiom's name. Secret criteria stay hidden (§12.1).
- **Data:** in `content/achievements.yaml`, each achievement from Tanzanite up has a `title`. The build checks that every one has a title, that titles are unique, and that no lower tier has one.
- **Styles:**
  - **Tanzanite and Vibranium:** text in the tier's color and material, with its gem glyph. These don't move.
  - **Solarium and Antimatter:** each title has its **own animated effect**, built on the tier visuals of §12.4 (Solarium radiant and gold, Antimatter a void with an iridescent rim).
  - **Axiom titles:** ink serif small caps with a silver ∈ glyph. Inductive, Well-Ordered, Inaccessible and Measurable don't move.
    - **Huge** animates: the letters slowly swell a little and settle.
    - **Edge of Consistency** animates: the title holds a smaller copy of itself, which holds another, zooming in endlessly.
- **Effects, in practice:**
  - They run in CSS and SVG only, the title stays real, selectable text, and contrast passes WCAG AA.
  - On leaderboard rows the effect plays only on hover or focus, so long lists stay calm and cheap. It plays in full on profiles, in lobbies and in the achievement's full-screen celebration.
  - On a Change of State line-up card, a title is in italics beside its gem instead (docs/change-of-state.md §4.2).
  - Reduced motion shows a still frame.
  - A preview of every title is at `/dev/titles`.

**Tanzanite**

| # | Achievement | Title | Why |
|---|---|---|---|
| T1 | Bedrock II | Keystone | The stone that holds the arch up |
| T2 | Diamond Unit | Unit Vector | A unit, at full magnitude |
| T3 | Frontier Hundred | Boundary Point | In topology the boundary is also called the frontier |
| T4 | Hundred Straight | Straightedge | Euclid's tool for drawing straight lines |
| T5 | Tier Six | Sixth Sense | Tier 6 |
| T6 | Half-Year | Solstice | 182 days is solstice to solstice |
| T7 | Unit Sweep | Exhaustive | The method of exhaustion: leave nothing out |
| T8 | Diamond Mind | Polymath | Every response skill |
| T9 | Year Diamond | Twin Prime | Two units, both Diamond |
| T10 | Perfect Year | Perfect Number | Two perfect Unit Quizzes |
| T11 | Grand Prover | Proofwright | A maker of proofs |
| T12 | Top of the Month | Supremum | The least upper bound |
| T13 | 🔒 Grandmaster Opening | Steep Gradient | Diamond in almost no time |
| T14 | 🔒 Contrapositive | Non Sequitur | Mastery that doesn't follow from its prerequisites |
| T15 | 🔒 Fractal | Self-Similar | The same rank at every scale |
| T16 | 🔒 Show Your Working | Worked Example | A solution posted every day |
| T17 | Hall of Fame | Patron | Patrons kept the scholars of every age |

**Vibranium**

| # | Achievement | Title | Why |
|---|---|---|---|
| V1 | Course Diamond | Closure | The whole course, closed |
| V2 | Ten Thousand | Myriad | Greek for ten thousand |
| V3 | Frontier Five Hundred | Cartographer | Has mapped the frontier |
| V4 | Triple Six | Honeycomb | Hexagons divide the plane most efficiently (Hales' honeycomb theorem) |
| V5 | Orbit | Revolutionary | One full revolution of the Sun |
| V6 | Two Hundred Straight | Geodesic | The straightest possible path |
| V7 | Challenge Master | Universal | ∀ Challenges |
| V8 | Diamond Everywhere | Everywhere Dense | Diamond in every neighborhood of the tree |
| V9 | 🔒 Flawless Frontier | Measure Zero | Errors: a set of measure zero |
| V10 | 🔒 Lone Wolf | Unique Solution | The only one who solved it |
| V11 | 🔒 QED | Tombstone | The ∎ that ends a proof |
| V12 | 🔒 Unblemished | No Remainder | A hundred questions, divided cleanly |
| V13 | 🔒 Speed of Thought | Instantaneous | The instantaneous rate of change |
| V14 | The Complete Archive | Archivist | Keeper of the whole collection |

**Solarium** (animated)

| # | Achievement | Title | Effect |
|---|---|---|---|
| S1 | Six Suns | Helios | Six small suns orbit the title on a hexagonal path |
| S2 | Five Hundred Straight | Infinite Ray | A thin beam of light runs through the letters and on past the end, never coming back; a new one starts every few seconds |
| S3 | Total Mastery | Totality | The title sits in front of a total eclipse: a corona flares around it, with beads of light at its edges |
| S4 | 🔒 Diamond Hands | Fixed Point | Sun rays turn slowly around a fixed dot beside the title, which stays perfectly still |
| S5 | 🔒 One Shot | Unit Impulse | A single sharp spike of light (a Dirac delta) rises from the baseline and lights every letter for an instant, then is gone |

**Antimatter** (animated)

| # | Achievement | Title | Effect |
|---|---|---|---|
| A1 | Annihilation | Annihilator | Void-black letters with an iridescent rim; a particle and an antiparticle appear at either end, meet in the middle and annihilate in a white flash. (In algebra, an annihilator is the set of elements that send everything to zero.) |
| A2 | 🔒 Event Horizon | Singularity | The letters bend around a black core at the title's center, as if gravitationally lensed, with a faint accretion ring |
| A3 | 🔒 Annus Mirabilis | Mirabilis | The letters are windows onto deep space: a starfield drifts inside them and a comet crosses once per cycle |

### 13.10 Storage
- `users/{uid}/meta/economy` holds:
  - `lemmasEarned` and `lemmasSpent` (*reached* Axioms follow from `lemmasEarned`); `axiomsProven`, the count claimed (§13.6), which only goes up;
  - `researchCreditedAt`, written as server time (the rules require `request.time`);
  - theorem levels, institutes built and Conjectures proven;
  - unopened packs per era, packs opened per era and Diamond and Platinum pity counters per era;
  - cards (id → count, foil) and staff slots per institute (slot → card id);
  - owned cosmetics, unlocked titles and the equipped title, name frame, picture frame, banner, keypad skin, celebration, node theme, showcase and colors (`theme` for light mode, `themeDark` for dark mode);
  - `lastVisit`: the balance, lifetime Lemmas and Research credited at the end of the last visit to the site, for the hub's **Since last visit** line (§13.11). It is written whenever the page is hidden or closed.
- **Balance** = `lemmasEarned − lemmasSpent`.
- **Firestore rules** refuse any write that lowers `lemmasEarned`, `lemmasSpent`, `axiomsProven` or a packs-opened count, or that makes `lemmasSpent` exceed `lemmasEarned`. This is the same guard as XP (§17.2). A purchase raises `lemmasSpent`, so every counter only goes up.
- **Saving:** changes are saved in the same batched write as XP and the public mirror (§12.2).
- **Public mirror:** `publicProfiles/{uid}` gains the equipped title, name frame, picture frame, banner, and showcase; the collection (card ids, with a foil flag; about 170 ids at most, well within a document); `lemmasEarned`; and `axiomsProven`. These feed the profile's collection and the **Cards collected**, **Lifetime Lemmas** and **Axioms** boards (§12.2). Theorems, institutes, staff and the balance stay private.
- **Logic:** formulas (earn rates, Research, Conjectures, theorem costs and effects, corollaries, Axioms, pack rolls) are pure functions in `packages/engine/src/economy.ts`, unit-tested like `level.ts`. Theorem, institute, Conjecture, Axiom (thresholds, cosmetics, titles), pack and shop values live in `content/economy.yaml`.
- **Implementation notes:**
  - The store is `apps/web/src/lib/economy.svelte.ts`, created with the profile. Every XP grant names its source (question, quiz, daily, rank-up, achievement, other) and pays its Lemmas there; awards that arrive before the economy loads wait for it.
  - `lemmasEarned` and `lemmasSpent` are saved as **increments**, so two tabs never overwrite each other's earnings or purchases, and spending is capped at what was earned (two devices can spend the same Lemmas; the rules would refuse that save, and every later one with it); packs, theorem levels and institutes gained on a device are listed until saved (`gains`) and added to the saved counts, so two devices' both count, while once-only awards (tiers, achievements, Full Weeks) are paid once and a cosmetic or Conjecture bought on both gives the second price back; everything else is merged with the latest saved copy before each save (counters take the larger value, collections the union). A save is a transaction, refused and worked out again if another device saved since it was read. The saved copy keeps the last 200 gain ids (`gainIds`), so none counts twice.
  - **Local-first:** every change is written at once to a browser copy (`localStorage`: the state, the increments not yet sent, and the saves sent but not yet confirmed); the batched save reaches Firestore within 15 seconds, or 2 for a purchase or pick on the Lemmas page or profile. If the load fails it is tried again, and until it works nothing can be bought or equipped (Edit profile shows only Name and Picture), since the change could not be saved. On load the browser copy is combined with the saved one (never lowering either), so a reload inside the save window loses nothing. Choices (equipped items, showcase, staff) come from whichever copy changed them last, so a pick made on another device isn't undone. Each save carries an id, and the saved copy keeps the last 20 (`saveIds`): a send the server never confirmed is sent again unless its id is there, so it's never lost or counted twice. The profile keeps the same kind of copy of XP, the activity counters, the daily record and question XP times; XP the server missed is granted again on the next load.
  - **Attempts** used on a question are kept in the browser until it's resolved, so a reload doesn't give tries back.
  - **Research** is credited in a Firestore transaction: the app stamps a server timestamp on the document, reads it back, and moves `researchCreditedAt` forward by whole hours, keeping the remainder. The rules refuse a `researchCreditedAt` after `request.time` or before the saved one. Crediting runs on load and every 10 minutes while the app is open.
  - **Retroactive grants:** level tiers and achievements reached before the economy existed pay their packs once, the first time the economy loads.
  - **Pack prices:** Antiquity 250 ∴, then an eighth of each era's institute (×15 an era). `economy_sim.py` includes buying them.
  - **Portraits** are served from `/content/cards/portraits/` (copied by `pnpm content`); cards without one show an engraved monogram.

### 13.11 Screens, layout and motion
Copy follows §16.1: bare labels, chips and numbers. Full sentences only in learning content (theorem, Axiom and Conjecture statements, card blurbs). The first-open notes follow the tip rule: one phrase, no full stop. There is **no sound** anywhere.

#### Where it lives
- **Header.** The nav gains **Lemmas** (→ `/lemmas`) after Leaderboards. The ∴ balance sits after the level badge, in short form (**4.56 M∴**), and also links to `/lemmas`.
  - **Count-up:** when XP or Lemmas change, the header number (and the level bar) rolls from the old value to the new one over about 600 ms, ease-out. The tooltip shows the final value at once. Reduced motion swaps instantly.
  - **Pip:** a small dot on the ∴ count while an Axiom is reached but not proven (screen readers: "Axiom to prove"). Nothing else pips: packs, affordable upgrades and new cards never do.
- **Hub** (`/lemmas`): tabs **Theorems, Research, Conjectures, Axioms, Packs, Collection, Shop**, under a summary strip. Only the hub takes the archive look (below), and on the hub the header takes it too, with the era's band under it; the result row, profile, pack overlay chrome and the rest of the site keep the standard style.
- **Profile** (§12.3): banner, name frame, title, name ornament, showcase, collection, and Axioms, equipped in the profile editor. App-wide cosmetics (keypad skin, celebration, node theme) are equipped in **Shop › Wardrobe**.
- **Show rewards off** (§13 rules) removes the nav link, header count, pip and hub; `/lemmas` shows "Rewards hidden (Settings)".

#### Hub summary
- **Contents, in order:** balance, **Research 11.5 k∴/day**, **Time Warp 420 / 600 XP** (a thin meter), next Axiom (**Union 440 k∴ / 500 k∴**, or the **Prove Union** / **Prove 3** button once reached), buy amount **×1 / ×10 / Max**, **Multipliers**.
- **Since last visit: +12.3 k∴, Research 14 h** heads the summary when anything changed since the last visit to the site (from `lastVisit`, §13.10). A visit starts when the app loads, or when the page comes back after being hidden for 30 minutes or more; the line stays for the whole visit, however often the hub is opened. It appears nowhere else: there is no return toast.
- **Multipliers** opens a panel listing every active multiplier by source: theorems, corollaries (achievements, level tiers, era sets), Axioms and, for Research, Conjectures and staff, with each source's total.
- **Sticky** at the top of the hub on wider screens; not sticky on phones (below).

#### Tabs: unlock and peek
- **From the start:** Theorems, Research, Packs, Collection and Shop.
- **Axioms:** when the first Axiom is reached.
- **Conjectures:** once Research reaches 250 k∴/day (half the first Conjecture's price per 100 days).
- **Later:** a final, quiet tab item lists the tabs not yet open as silhouettes with their bare-label condition ("Axioms (7 k∴ earned)"). It disappears once every tab is open.
- **First-open note:** the first time a tab opens, one marginal phrase says what it's for, with no full stop (e.g. "Institutes earn Lemmas while you're away, boosted by the cards you place in them"); `copy.test.ts` checks them. × dismisses it for good, on every device: it's saved to the account (`hubNotes`, add-only) as well as the browser.
- **Keys:** Shift+1–7 switch tabs. Every hub shortcut is off while typing in a field or while a sheet or overlay is open; buttons name theirs in their tooltip ("Max (M)").

#### Buying
- **Buy amount** ×1 / ×10 / Max (in the summary) applies to every theorem and institute button. The button shows the total for that amount; Max also shows the count: **Max (7) 12.4 k∴**. If ×10 isn't affordable the button stays pencil and shows what 10 would cost.
- **No confirmations and no undo.** A purchase applies at once and saves with the next batched write (§12.2).
- **M** buys the max on the current tab only (Theorems or Research): it repeatedly buys the single **cheapest next level** available on that tab, including theorems it newly unlocks, until nothing more is affordable. It never buys Conjectures, packs or cosmetics. A toast reports **Bought 23 levels · 41.2 k∴**.
- **Affordability: inked vs pencil.** Affordable items render in full ink. Unaffordable ones render in pale pencil grey, with their price. There are no fill bars, progress rings, tab dots or badges: affordability never pulls.

#### Theorems: the proof tree
- **Hand-placed SVG** of the 11 theorems, each at a fixed position given in `content/economy.yaml`, composed to read like a page of a proof. Nodes are engraved plates with the name and level (**Lv 12**). Edges are ink lines ending in a small ∴: prerequisite ∴ theorem.
- **Locked theorems** are pencil outlines with the requirement as a label (**Successor Function 5**). Binomial Theorem shows "Not available yet" until games ship.
- **Selecting a node** opens a side panel (a bottom sheet on phones): name, statement (one line of KaTeX), effect now → next (**+24 ∴/question → +26**), cost at the chosen buy amount, the ×1/×10/Max buttons, Requires and Unlocks. Nodes are focusable in reading order; Enter opens the panel and Escape closes it.

#### Research: institutes and staff
- **One row per institute**, in era order: the institute's engraving, name, era, copies, output per day (per copy and total, staff boost included) and buy controls.
- **Staff strip** under each row: the slots, each filled with a portrait thumbnail in its rarity frame or drawn as a dashed empty slot; the total staff boost (**Staff +64%**); and when the next slot opens (**Next slot at copy 8**, or **12 / 12 slots** once full).
- **Click a slot** to open a picker of that era's owned cards, sorted by boost (Diamond foil first), each with its boost. A card already in a slot is marked **Slotted**, and choosing it moves it. **Remove** empties the slot. Newly pulled cards never fill or replace slots on their own.
- **Locked institutes** show as a sealed silhouette with the bare-label condition (**Build an Academy**).

#### Conjectures: the ledger
- **A vertical ledger in order.**
  - **Proven** entries carry a **Proved** stamp, the date the student proved it, and the real prover and year.
  - **The next entry** shows its cost, statement, the Research rate it would give (**×2.5 → 27.0 M∴/day**) and **Prove** (inked when affordable).
  - **Later entries** show their cost and statement in pencil.
  - **The open problem** (P versus NP) sits below a double rule labeled **Open**.
- **Proving one** opens a full-screen celebration: the statement, who really proved it and when (or "Open"), and the new Research rate.

#### Axioms
- **A ladder of 18**, in two groups: **ZFC** and **Large cardinals**. Each row has the name, threshold, statement (as marginalia), cosmetic and title.
  - **Proven:** inked, with the date.
  - **Reached:** a **Prove** button.
  - **Next:** lifetime progress, **640 k∴ / 700 k∴**.
  - **Later:** pencil. Their cosmetics show as a silhouette with the condition until proven.
- **Claiming:** **Prove** (in the summary or on the ladder) opens a full-screen celebration: the Axiom, its statement and what it unlocks (cosmetic, title, +5%), with **Equip** and **Later**. Equip puts the cosmetic (and title) on at once.
- **Several reached:** **Prove 3**. The earlier ones flash by briefly (name and statement, about 0.8 s each), and the highest gets the full celebration. The unlocks list each cosmetic and title with its own **Equip**; **Later** closes.

#### Packs
- **One pack per era**, in era order, each drawn in its era's style. Each shows:
  - the unopened count and the era's price, with **Buy** and **Buy 10**;
  - **Open**, **Open 10** and **Open all**;
  - set completion (**14 / 24**), the pity counters (**Diamond in ≤ 61, Platinum in ≤ 7**) and the Diamonds still missing;
  - the odds table, always visible beneath it.
- **Locked eras** show as sealed packs with their condition (**Build an Academy**).
- **Granted packs** wait here quietly: no toast, no pip, no prompt anywhere else.

#### Opening a pack
- **Single pack:** a full-screen overlay.
  - **The cards:** three face-down cards fan out; the third, the guaranteed Gold-or-better card, is slightly larger and last. All backs look the same, so nothing tells what's coming.
  - **Flipping:** click or tap a card, or press Space or Enter, to flip the next one (a 3D turn of about 300 ms; a crossfade with reduced motion). **Reveal all** flips the rest.
  - **Duplicates** flip like any card and carry a count badge (**×2**). A foil duplicate of a held card shows **Foil upgrade**.
  - **A Diamond** flips like the others, then gets a crystal burst of about 1.5 s behind it as it enlarges to the center with its portrait large. A click or any key settles it back into the fan.
  - **The end** shows one line, **New 2 · Duplicates 1, +20 ∴**, the pity counters below it, and **Open another** (same era, if any are left) and **Done**. Escape first reveals all, then closes.
- **Open 10 / Open all** skip the flips and end on a grid of the **newly collected cards only** (rarity-sorted, foils marked), then one line: **New 6, Duplicates 14, +2.1 k∴**, with the pity counters below it.
- Screen readers hear each reveal ("Euler, Platinum, New"); face-down cards are buttons ("Card 2 of 3").

#### Cards
- **Portraits** are processed offline into **one ink-wash style**, so a set looks coherent whatever the source (painting, photo, bust, stamp or sketch):
  - **Framing:** the face at a fixed size and eye line, the image always filling the card, inside an oval that fades into the paper.
  - **Tone:** contrast evened out, four flat bands of ink on the paper tone, and inked edges. Line drawings (mostly bare paper) keep a clean ground with smooth solid strokes and one light shade, and small sources are smoothed before banding, so neither turns blotchy.
  - **Stored** as 480 × 600 WebP next to the card YAML, with the source, author and license kept (§13.7).
- **Face:** portrait, name and rarity. **Detail view** (click a card anywhere): the enlarged card plus dates, era, field chips, blurb, related-skill chips (links to the skill page), copies owned, foil, which slot it's in, and the portrait credit in small type (author, license and source link; required for CC BY and CC BY-SA, shown for every portrait).
- **Rarity frames in archive materials:** Silver is pewter, Gold is gilt leaf, Platinum is engraved steel, Diamond is cut crystal over vellum. The rarity is also written on the frame, so color is never the only signal.
- **Foil:** a holographic sheen that follows the pointer, or a finger dragged across the card on touch. Device motion is never used, so no permission is ever asked. Reduced motion shows a still gilt rim.
- **Sizes:** a 5:7 card, about 96 px wide in grids, 180 px in the reveal and 320 px in the detail view.
- **No "New" markers** on cards or cosmetics: the reveal was the moment.

#### Collection
- **Hub tab:** one shelf per era, in era order. The shelf header shows the era, **14 / 24**, foils, and a **Complete** stamp with the frame once finished. Inside, cards are grouped by rarity (Diamond first, down to Silver) and by birth year within each rarity. Uncollected cards are silhouettes with their name, rarity and fields.
- **Profiles** show the same shelves, read-only, with that student's cards.

#### Shop
Three sub-tabs.
- **Wardrobe:** what the student owns, by slot (keypad skin, celebration, banner, node theme, picture frame, name frame, title, Lemma icon, and name ornament), each with **Equip** / **Equipped** and a **Default** option. Items that can't be bought show as a silhouette with their condition: **Axiom Union, 700 k∴**, **Machine Age set**, **Achievement: Keystone** (secret criteria stay hidden, §12.1).
- **Shop:** buyable designs on category shelves, each with its price, **Preview** and **Buy** (**Owned** once bought).
- **Colors:** every color with a light and a dark swatch, **Buy** or two toggles, **Light** and **Dark**, that equip it for that mode, and **Default** with the same toggles; Axiom colors show their condition.
- **Preview** opens a sheet with a live sample, and **Buy** is available there:
  - a keypad skin as a working mini keypad;
  - a celebration played on a sample answer, with **Replay**;
  - a picture frame on the student's own picture;
  - a banner as a profile hero with the student's own name;
  - a node theme on one section of the student's real map.

#### Profile hero
- **Layout:** the banner runs across the top. The picture and the name, each in its frame, overlap the banner's lower edge, with the equipped title under the name. The three showcase cards sit on the right (below on phones). Collection and Axioms proven follow further down.
- **Your own profile:** shows in full from sign-up, before the first answer: until the public copy exists (it is written by the first answer) the page is built from your account, with zeros and "None yet" where nothing is earned. One **Edit profile** button, on the banner, opens the profile editor.
- **Profile editor:** one sheet, also opened from **Settings** and by `?edit` on your own profile (so Back closes it).
  - **Live preview** of the banner, framed picture, framed name, title, and showcase stays at the top while the choices scroll.
  - **Rows**, closed at first, each showing what's set now and opening in place: **Name** (the display name, name frame, and name ornament), **Picture** (the picture and its frame), **Title**, **Banner**, and **Showcase**. Each slot lists its default, then what the student owns, each drawn as it looks. Locked items are folded under their count (**12 locked**), as silhouettes with their condition.
  - **Saving:** the name and picture save with **Save**; everything else saves at once with the next batched write.
  - If the economy hasn't loaded, or failed to, only the name and picture can be edited.

#### Result row
- **+24 XP** and **+48 ∴** side by side on one line, not joined by a dot (the row breaks them apart) (§16.4). The answer that fires the Time Warp adds **Time Warp +12 h, +5.4 k∴** under it.
- **Breakdown tooltip** on the ∴ chip: base, flat bonuses (Successor Function), each multiplier, and the total.
- **Rewards off:** XP only, and the row reflows with no gap.

#### Celebration order
- **On problem screens**, toasts play one at a time in this order: rank-up, achievement, level-up. Each stays **10 seconds**. A full-screen moment (a level tier) waits until **Next** is pressed or the screen is left.
- **Only one full-screen moment shows at a time.** Several play smallest first, biggest last: level tier, then Axiom, then Conjecture, then a WACE Rewind (§5.3a).
- Axioms and Conjectures are always started by the student's own click in the hub, so they never interrupt a question.

#### The archive look (hub only)
- **Built from tokens** layered over the site's own (`--paper`, `--paper-fiber`, `--ink-archive`, `--pencil`, `--rule`, `--plate`, `--gilt`), each with light and dark values, generated by `scripts/archive_tokens.py`, which checks that every stage passes WCAG AA.
  - **Paper:** a warm off-white surface with a faint fiber texture (an inline SVG noise, at low opacity). In dark mode it's a deep ink-blue "blueprint" paper.
  - **Engraved rules and plates:** double hairline borders, corner ornaments, and numbered plates as tab and section labels (**Pl. I Theorems**).
  - **Numerals:** STIX Two Text with old-style figures in prose; lining tabular figures for prices and counts.
  - **Marginalia:** statements set as margin notes beside their entries at 1024 px and up; inline, in italics, below that.
- **Escalation**, in three stages; the student doesn't choose:
  1. **Eras.** Each era is unmistakable, in light and dark: its own palette, a band across the top of the hub (a Greek key, a lapis-and-gold border, engraved hatching, a printer's double rule, brass rivets, a measured blueprint scale) and its own lettering. The hub takes the style of the latest era whose own institute is built (Antiquity until then; the Golden Age look comes with the first House of Wisdom, not the Academy that opens the era): Antiquity, parchment and ink; Golden Age, illuminated manuscript; Renaissance, copperplate; Enlightenment, printed folio; Steam Age, lithograph and brass; Machine Age, blueprint; Space Age, back to the site's own minimalist look (§16.1): the present day.
  2. **Axioms**, once every era's institute is built. Each proven large cardinal darkens the minimalist page a step toward night, with the ink turning to starlight. Large cardinals already proven count at once.
  3. **Conjectures**, once all 18 Axioms are proven. Each proven Conjecture adds a constellation, ending in an Antimatter-like void (§12.4) at P versus NP.

#### Phones (≤ 640 px)
- Hub tabs become a **☰ menu**: a sticky bar with ☰ and the current tab's name. The menu lists the tabs and the Later peek.
- The summary is **not sticky**: it heads the page and scrolls away.
- Side panels and pickers become bottom sheets, and marginalia go inline. The proof tree scales to the width, with touch targets of at least 44 px.

#### Accessibility and motion
- **Reduced motion:** tweens swap instantly, flips crossfade, and bursts, sheens and celebration motion show still frames.
- **Keyboard:** every tab, node, slot, card and button is reachable. Escape closes the top sheet or overlay.

#### Previews
`/dev/cards` (every rarity, foil, the reveal, the Diamond reveal, duplicates), `/dev/archive` (every stage, light and dark), `/dev/celebrations` (Axiom, multi-Axiom, Conjecture and WACE Rewind moments, and the queue order) `/dev/cosmetics` (every shop and Axiom cosmetic in its preview frame), `/dev/themes` (every node theme and site color on the full tree of any course, with sample ranks), and `/dev/maps` (every Change of State map). Previews never equip or save anything.

---

## 14. Social

### 14.1 Solution discussions
- Discussions exist **only for daily and monthly problems**, and each thread is **open and visible the whole time**, including while the problem is live.
- **Monthly threads take short posts while the problem is open:** at most **200 characters** per post or comment, room for a question or an answer to one but not a solution. The limit lifts when the month ends (midnight Perth time); the composer shows the count, and `firestore.rules` enforces it.
- **Not pushed at students:** results and notifications never link to or preview discussions. Students reach them through the **Discussions** page, which has search by date, problem and text, or the daily problem's quiet **Discussion** button (beside Tutorial, Share and Report), which opens that day's thread.
- **Spoilers rely on good faith.** There is no automated spoiler blocking.
- **Spoiler tags:** `||label: hidden text||`, or `||hidden text||` without a label. Hidden text renders as a blurred block that is revealed on click. Hovering (or long-pressing on touch) shows a **tooltip with the author's label** describing what's hidden, e.g. "full solution to (b)" or "hint: consider parity". With no label, the tooltip says "Spoiler". LaTeX inside spoilers is supported.
- **Anyone** can post and comment. Posts support Markdown and LaTeX.

- **Phase 1 implementation.** `/<course>/discussions` lists threads (most recently active first) plus today's two daily problems (Year 11 and Year 12), and filters by date (a past date shows that day's problems even with no posts yet), year group and text (problem name and every post's text). Each monthly problem that has opened is listed too ("Monthly, December 2026, Year 11, Tier 6"; a date filter matches its month). A thread page shows the problem as served that day (rebuilt from the same seed as the daily page), its solution behind **Solution** (for a monthly problem, **Show solution** once the month has ended), the posts with their comments (one level), and a composer with **Preview**. Authors can delete their own posts.
- **Storage:** `discussions/{day}:{course}:{year}` (a monthly thread: `{month}:{course}:{year}`) holds the post count, last activity and every post's text (for search, capped at 200,000 characters); its `posts` subcollection holds each post and comment (`parent` names the post a comment is on). Posting is one transaction (the post plus the thread's count and text). The thread list and each thread's posts are read once and kept for two minutes; your own posts update the copies without a re-read.
- **Safety:** posts are students' own writing, so raw HTML shows as typed, links are limited to safe protocols, and the HTML is sanitized (DOMPurify) before KaTeX output is added. KaTeX runs with `trust: false`.

### 14.2 Moderation
- A **banned-words list** of identity-based slurs (race, ethnicity, sexuality, gender identity, disability) and purely sexual terms applies to posts, comments and display names, checked client-side and again in Firestore rules. Profanity and general insults are not banned.
- **Blocking** (with Phase 3): hides a player's messages and posts from the blocker, everywhere. The blocked player can still write, and is told once by a message in the table chat of a game they share ([`change-of-state.md`](change-of-state.md) §8.2).
- No other moderation for now, given the small group.
- **Phase 1 implementation.** The list is `content/banned-words.txt` (one per line; owner-edited). The content build copies it to `/content/banned-words.json` for the app, and `pnpm moderation` writes it into `firestore.rules` as a `clean()` function (whole words, case-insensitive, plus -s/-es/-ed/-ing); deploy the rules after changing it. Matching catches **swapped numbers and symbols** (`5lut`, `f4g`, `s1ut`, `$lut`: a→4 @, b→8, e→3, g→6 9, h→#, i→1 ! | l, l→1 | i, o→0, s→5 $, t→7 +, z→2), repeated letters (`sluuut`) and, in the app, spaced-out letters (`s.l.u.t`). The same pattern (`packages/content/src/moderation.ts`) runs in the app and in the Firestore rules. A word can't start with a swapped-in digit unless a real letter follows, so plain numbers never match (checked against every number below 100,000 and all course text). Posts and comments with a banned word are refused; a display name with one shows as "Student" on the public mirror and is refused at sign-up.

---

## 15. Competitive play (Phase 3)

What players see and do in Campaign (screens, orders, chat, replay, manual, and vanities) is in [`change-of-state.md`](change-of-state.md). The game was called Frontline until January 2027, and its scripts keep that name.

Competitive play has one main mode, **Change of State Campaign** (3–7 players, alliances, territory and a tech tree, played over days), a shorter **Live Change of State** for one sitting, and three 1v1 minigames: **Divide**, **Dare** and **Race**.

### 15.1 Principles
- **Every answer pays out.** A correct answer turns into troops or points in the game straight away.
- **Short and simple.** Live Change of State takes about 25 minutes, Race 3, and the other minigames about 10 (25 on Hard). Every mode's rules fit on one screen.
- **Time is a budget, as in an exam.** Every live mode except Race has:
  - fixed phase timers or a time bank per player, so no game waits on its slowest player;
  - no reward for answering before an opponent;
  - simultaneous rounds wherever possible.

  Race is the deliberate exception: a short fluency drill at Tier 1 only (§15.5).
- **Tiers 1–3 in live games.** An auto-marked Tier 4 question usually takes 5–15 minutes, too long for most live play (§4). The exceptions are the Hard minigames, which run longer and reach Tier 4 (§15.5), and Campaign, with no clock, which uses Tiers 1–4.
- **Difficulty is a choice, never a dominant one.** In live games, payouts follow those times, so a tier pays about the same per minute and the best tier is the one you'll get right. In Campaign, with a fixed number of questions, harder tiers pay more per question, and the risk is a wrong answer.
- **Answers count as practice.**
  - Every competitive answer updates the skill's θ, gates and response skills like normal practice.
  - Competitive questions allow **one attempt**: correct counts as a first-try solve, wrong as outcome 0.
  - In live games the worked solution is shown when the game ends, not mid-game. In Campaign it's shown right after the answer, so one game never serves the same question with the same numbers twice.
- **Every player has an Elo rating for every game mode** (§15.7): Change of State, Divide, Dare and Race. These ratings are separate from skill θ and never touch mastery ranks.
- **Question pool.**
  - Competitive modes draw from **the same question pool as normal practice**. There is no separate competitive bank, so every question written serves both.
  - Auto-marked questions only. Free-response is too slow to mark live.
  - The lobby sets the syllabus scope (section, unit or course), Campaign or Live (Campaign unless changed) and battle forecasts on or off for Change of State, and Easy or Hard for Divide and Dare.
  - Questions are drawn from that scope at the tier each turn needs, preferring ones no player in the game has seen.
  - Questions answered in a game count as seen for practice selection too (§5.7).
  - Competitive play needs deep pools, which is why it comes after Specialist Units 1–4 have full content.
- **Campaign and live play.**
  - Change of State is played mainly as **Campaign**, asynchronous and played over days (§15.4a).
  - Live Change of State and the 1v1 minigames are played in one sitting.
- **Lobbies:** private games joined by invite link or code. No public matchmaking for now.

### 15.2 Change of State: the map
A game of alliances and betrayal for 3–7 players, in the spirit of Diplomacy. Answer questions to raise troops, make deals in private chat, then move in secret orders that are revealed all at once. No deal is binding: the orders are the only promise that counts.

**Two ways to play.**
- **Campaign,** the main mode: asynchronous, a turn whenever you like, over days, with city-states, a tech tree and alliances (§15.4a).
- **Live:** about 25 minutes in one sitting, on phase timers.

§15.2–§15.4 are the rules both share, with Live's timers. Campaign's changes are in §15.4a.

**Maps.** Three hand-made maps, each with its own geography. Starts are deliberately uneven: some are rich but surrounded, others safe but poor, so every start plays differently and needs different friends.

| Map | Players | Regions | Cities | Shape |
|---|---|---|---|---|
| Strait | 3–4 | ~20 | 9 | Two coasts joined by two narrow crossings |
| Crossroads | 4–6 | ~28 | 13 | A rich heartland behind mountains, with five passes into it, and poorer lands around it joined by narrow coast roads |
| Continents | 6–7 | ~36 | 17 | Two home continents, a rich one between them where nobody starts, and islands. In Campaign, crossing takes Navigation. Live has no techs, so anyone can cross |

- **Starts:** before the first turn, each player presses **Roll** for a number from 1 to 100, and ties roll again. From the highest roll down, each player picks a slot in the order (first, second, and so on to last), then players pick a start each in slot order, seeing who took what. 15 seconds a pick, and 30 for a start in Campaign, which everyone starts together ([`change-of-state.md`](change-of-state.md) §4.3). Each is a home city with 3 troops. Starts nobody picks become neutral.
- **Cities:** after each Fall, every city you hold adds 2 troops to your reserve. Worth 15 points at the end.
- **Neutral cities** start with 2 troops (in Campaign they're city-states, §15.4a). Other neutral regions start empty.
- **Each region is one hexagon tile,** and the map's overall shape is irregular. Regions border each other where their tiles share a side. Mountains are tiles nobody can enter, and water is where there is no tile; both shape the routes.
- Maps are data files in `content/change-of-state/maps/`: each region's tile, mountains, sea crossings, starts, and cities, with a version number (e.g. `crossroads@1.0`), edited with a small map editor. Geography is invented, and places are named after hubs of thought up to the Enlightenment: cities have city names, and other regions have region names ([`change-of-state.md`](change-of-state.md) §5.1). The host picks a map with room for everyone, and where two fit (4 and 6 players) there's a choice. Each map also has a larger Campaign edition (§15.4a).
- **Balance:** before release, bot simulations play each start thousands of times and flag starts that win too often or too rarely. After release, win rate by start is tracked, and maps are retuned by publishing a new version.

### 15.3 Change of State: turns
**6 years.** Each year is a Supply phase, then Spring orders, then Fall orders: 12 turns of orders in all. Phases have fixed timers, so a game takes about 25 minutes.

**Supply** (2 minutes, everyone at once)
- Answer questions from the lobby's scope at any of Tiers 1–3, as many as you can. Each correct answer adds troops to your reserve:

  | Tier | 1 | 2 | 3 |
  |---|---|---|---|
  | Usual time | 15 s | 1 min | 3 min |
  | Troops | 1 | 4 | 16 |

- **A wrong answer locks you out of Supply for 10 seconds,** so guessing doesn't pay.
- **At most 3 Tier 1 questions** a Supply.
- A question still open when Supply ends carries over to the next Supply. In year 6 it's lost.
- Chat stays open, so time spent scheming is time not spent raising troops.

**Orders** (Spring, then Fall, 60 seconds each, secret)
- **Place** your reserve on any of your regions. Placed troops hold there that turn and can move or support from the next.
- Give each region's troops orders, split however you like:
  - **Hold:** stay and defend.
  - **Move** into a neighboring region.
  - **Support** a fight in a neighboring region: add their number to one army there, anyone's, without moving. Supporting troops still defend their own region, and a support is cut if that region is attacked.
- **Gift** up to 5 troops of your reserve a turn to another player: payment for a deal, or a bribe.
- When time is up, everyone's orders are revealed and resolved at once.

**Battles.**
- Every army in a region, moving in or holding, fights. Its strength is its troops plus any support it gets. Your own armies arriving together join up.
- The strongest army takes or keeps the region. The others are destroyed, and the winner loses as many troops as the next strongest army had, always keeping at least 1.
- **Standoff:** on a tie for strongest, nobody moves in. Attackers go back where they came from, unharmed, and the region stays with whoever held it. If the region they left was taken behind them, they go to their reserve.
- All battles happen at once, so who submitted first never matters.
- Two armies moving into each other's regions meet on the border first: the stronger carries on, losing as many troops as the weaker had.
- **Out:** a player with no regions is out of the game, placed behind everyone still in (the earlier out, the lower).

### 15.4 Change of State: diplomacy and scoring
**Talking.**
- Private chat with any player or group of players, plus a table chat for everyone, open the whole game. The banned-words list applies (§14.2), and players can block each other (§14.2).
- Every reveal shows who attacked and who supported whom, so a betrayal is public the moment it happens.

**Winning.**
- **Outright:** hold more than half the map's cities after any Fall and you win at once. The others are placed by score.
- **Otherwise,** after year 6: **15 points per city, 5 per other region.**
- Scores, every region's troops and every player's reserve are always visible. Orders are secret.
- **Threats:** each of your cities shows the most troops one rival could bring into it next turn: their troops that can reach it. It's highlighted when that beats the city's troops.
- Ties are broken by cities, then by correct answers. Players still level share the place.
- **Leaving:** a player who leaves holds every turn from then on (in Campaign, a bot takes their seat, §15.4a) and is placed last.
- **Out** players keep their chats and can still talk to anyone.
- Final placement updates every player's Change of State Elo (§15.7).

### 15.4a Change of State Campaign (correspondence)
Change of State's main mode, played at its own pace like an online game of Civilization: take your turn whenever you like, and it resolves once everyone has played. The orders, battles, chat and scoring are the shared Change of State rules (§15.2–§15.4). Campaign adds time to think, harder questions, more room, city-states, an empire to grow, a tech tree that changes how you play, and alliances.

**Maps.** Each map's Campaign edition has more regions and cities, so starts are further apart and there's time to build before the first war.

| Map | Players | Regions | Cities |
|---|---|---|---|
| Strait ([`change-of-state.md`](change-of-state.md) §5.6) | 3–4 | 45 | 14 |
| Crossroads ([`change-of-state.md`](change-of-state.md) §5.7) | 4–6 | 63 | 21 |
| Continents ([`change-of-state.md`](change-of-state.md) §5.8) | 6–7 | 81 | 27 |

**City-states.** Every neutral city is a city-state.
- It starts with **12 troops** and gains **2 every Fall**, up to 30, so the longer you wait, the more it costs.
- **They arm up:** whenever one falls, every other city-state gains 3 troops (up to 30), once the turn's battles are done.
- **It strikes back:** attacked and still standing, it sends half its troops the next turn against the attacker's weakest region next to it. If they win, that region goes neutral. Everyone is told when a city-state is about to strike.
- Taken, it's an ordinary city.

**Turns.**
- **35 turns:** Spring and Fall orders, ending in the Spring of year 18.
- No deadlines. A turn resolves the moment the last player submits, so a game can finish in an evening or run for weeks.
- **Supply comes first:** orders open once a player has answered their question or skipped it. Chat, alliances, and techs are open throughout.
- **Changing orders:** a submitted turn can be changed until it resolves.
- **Skip vote:** once a player has had 24 hours on a turn, everyone else can vote to skip them. Their regions hold for that turn.
- **Votekick:** while a player's most recent turn was skipped, everyone else can vote to remove them.
- **Bots:** three skipped turns in a row, a votekick, or leaving gives the seat to a bot for good, and the player is placed last. The bot defends, has only its cities' income, ends its alliances with both stakes returned, and can't win. Every missed turn is warned about. When only one person is left, they win.
- **Notifications,** on the site only: a **Your turn** badge in the header, messages, alliance offers, and missed turns.

**Supply** (each turn, in your own time)
- **One question** a turn, at any of Tiers 1–4, with no timer.
- Before opening it, choose what it pays: **troops** or **Insight** (for research). Opening it uses it up, so there's no backing out of a hard one.

  | Tier | 1 | 2 | 3 | 4 |
  |---|---|---|---|---|
  | Troops or Insight | 3 | 9 | 18 | 30 |

- With one question and no clock, harder questions pay more; the only risk is getting them wrong, which leaves that turn with no troops or Insight from Supply.

**Cities grow.** A city pays 2 a year when you take it, and 1 more for every year you hold it without a break, up to 5. Losing it starts it again at 2. Each Fall, your cities pay in troops or in Insight, as you choose, so science grows with your empire.

**Tech tree.** Campaign is set in the Renaissance, around 1450–1650, and its techs come from that age. Spend Insight on techs; each needs the one listed beside it, if any, and lasts the game. Every new tech is announced to everyone when the turn resolves, so an early Printing Press gives a science rush away; unspent Insight is private. When a player with the Printing Press reaches 60% and 80% of the Scientific Revolution's cost, everyone is told.

| Tech | Insight | Needs | Changes |
|---|---|---|---|
| Embassies | 5 | | Make **alliances** with players who also have Embassies (below) |
| Navigation | 20 | | Your armies cross lakes and seas, which open new routes on every map |
| Cavalry | 25 | | Your armies move up to two regions a turn |
| Printing Press | 40 | | Answers you take as troops also pay half their value in Insight, rounded down, from the turn after it's researched |
| Cannon | 40 | | **Bombard:** instead of moving or supporting, troops destroy a third of their number in a neighboring region, rounded down. Bombarding never takes a region or leaves it with fewer than 1 troop |
| Star Forts | 20 | Cannon | Build a **fort** in a city for 10 troops: troops holding it count 1.5 times, and bombarding it does half as much |
| Colonies | 20 | Navigation | Found a **city** for 10 troops in a region you hold that doesn't border another city. At most 3 |
| Post Roads | 20 | Cavalry | Your armies move any distance through your own land, then one region beyond |
| Scientific Revolution | 260 on Strait, 360 on Crossroads and Continents, whose players hold more cities | Printing Press | **Science victory:** you win at the end of the next Fall if you still hold your home city. With 6 or 7 players you also need one other city, and wait for a Fall when you hold one. If your home city falls first, whoever then holds it at the end of two Falls in a row wins, you included (with 6 or 7 players, also holding one other city) |

**Sacking.** A player whose home city is taken loses half their unspent Insight.

**Alliances** (needs Embassies).
- **Who:** both players need Embassies, wherever they are on the map.
- **Terms:** the proposal sets how long the alliance lasts and how punishing a betrayal is, and the other player accepts, declines or changes the terms and sends them back:
  - **Length:** 2–10 turns, or until ended;
  - **Stake:** troops each ally puts up from their reserve, held aside while the alliance lasts (the proposer's when they propose, back to them if it's declined or changed; the other's when they accept, and nobody can offer or accept a stake bigger than their free reserve);
  - **Infamy:** 0–6 turns.
- An agreed alliance, or an agreed end, takes effect when the turn resolves, and then everyone sees it (not its terms, until the game ends). Allies can't attack each other, or support an attack on each other.
- **Breaking it:** either ally can break it as a secret order, in time to attack the same turn, and everyone sees who did when the turn resolves. The breaker's stake goes to the betrayed player, and the breaker is **Infamous** for the agreed turns: they can't make alliances, and the player they betrayed counts 1.2 times as strong against them, attacking or defending. On the turn of the break, whatever the Infamy, the betrayed player counts 1.5 times as strong against them.
- **When it runs out,** or is ended by agreement, both stakes come back, with no Infamy. Allies can renew it, on the same terms or new ones.
- **Infamy at the end:** any Infamy still running when the game ends costs 10 points a turn, so a last-turn betrayal isn't free.
- Allies still win alone.

**Winning.** Three ways, whichever comes first: more than half the map's cities after a Fall, including at least two other players' home cities (colonies count, and add to the total), Scientific Revolution (or holding a fallen Scientific Revolution home city through two Falls), or the best score after the last turn, counted as in live Change of State. On the same Fall, the winner's own Scientific Revolution counts first, then the outright win, then a fallen science city. If two players meet the science win together, the one with more cities wins, then the one with more correct answers. **Win warnings:** besides the science alerts, everyone is told when a player is one capture from an outright win ("1 city from winning") or already has enough before a Fall. In 22 test games conquest won 14 and science 7, but only science had a warning; this one still needs test games. The Scientific Revolution announcement names the turn it wins ("wins at the end of Year 12 Fall"), and an order that can't work (attacking an ally, a region out of reach) is flagged before the turn is submitted. Campaign games update Change of State Elo (§15.7).

### 15.4b Change of State: fair play
**Strategies that would ruin a game, and the rule that stops each:**

| Strategy | What stops it |
|---|---|
| Guessing Supply questions as fast as possible | A wrong answer locks Supply for 10 seconds (§15.3) |
| Racing through Tier 1 questions, which a fast student answers in a few seconds | At most 3 Tier 1 questions a Supply (§15.3) |
| A losing player, or a second account, feeding every troop to one player | Gifts are capped at 5 troops a turn (§15.3); rated games need signed-in accounts and repeat games are unrated (§15.7) |
| Leaving a game to dodge a loss | A player who leaves is placed last (§15.4) |
| Turtling behind forts and racing to the Scientific Revolution | It costs 260 Insight on Strait and 360 on the larger maps, about 19–26 turns of an average student's whole Supply unless their cities pay Insight too, and everyone is told when a player is 60% and 80% of the way there, allies included, who can break away for a little Infamy rather than lose. With 6 or 7 players the winner also needs a second city, so a safe corner isn't enough. A thinly held home city gets taken, which sacks half the Insight; a player who turtled and missed holds one city at the end |
| Saving up reserve to drop a surprise army next to a target | Placed troops can't move until the next turn, and every reserve is visible (§15.2, §15.4) |
| Starting in a quiet corner to tech in peace | Quiet starts are poorer (§15.2), everyone sees who picked them, and map balance tracks win rate by start |
| Winning Campaign outright by sweeping up city-states | City-states are strong and strike back, and the outright win also needs two other players' home cities (§15.4a) |
| Bombarding every turn for free damage | Bombard kills a third, never takes a region or leaves fewer than 1 troop, and costs the troops their move and support |
| Forts that nothing can break | Forts multiply by 1.5, not 2; bombarding still hurts them at half strength |
| Founding colonies everywhere for income and points | Not next to another city, at most 3; they raise the outright-win total too |
| Making every answer pay twice with the Printing Press | It pays half value in Insight, and only on answers taken as troops |
| Opening questions and backing out of hard ones in Campaign | Opening the turn's question uses it up (§15.4a) |
| Betraying an ally on the last turn, when Infamy no longer matters | Infamy still running at the end costs 10 points a turn (§15.4a) |
| Skipping a slower player in Campaign | A skip vote opens only after 24 hours on the turn (§15.4a) |
| Kicking the leader to stop a win | A votekick needs everyone else to agree, and only while the player's most recent turn was skipped (§15.4a) |
| Two people sharing a question's solution in Campaign | One game never serves the same question with the same numbers twice (§15.1) |

**Accepted risks.** Answer keys are in the public bundle (§15.6), and Campaign's untimed questions can be worked with outside help. Lobbies are private games among people who know each other, the same trust as practice (§19).

### 15.5 1v1 minigames
Each minigame has its own Elo (§15.7), updated after every game. Except for Race, each player has a time bank (chess clock); questions left when it runs out count as wrong. Points are each question's tier unless stated otherwise.

**Easy and Hard.** Divide and Dare each have two versions, chosen in the lobby:

| Version | Tiers | Time bank | Length |
|---|---|---|---|
| Easy | As listed below | 10 minutes | about 10 min |
| Hard | Every tier 1 higher | 25 minutes | about 25 min |

Hard games pay their higher tiers as points, and both versions share the mode's Elo.

**Divide** (I cut, you choose).
- **3 rounds.** Each round:
  1. 4 problems appear, at Tiers 1, 2, 2 and 3, with full stems visible.
  2. The **Divider** splits them into two piles, of any size.
  3. The **Chooser** takes one pile, and the Divider gets the other.
  4. Both solve their piles at the same time. Each answer shows as right or wrong to both players as soon as it's in.
  5. **Steal:** any problem your opponent gets wrong is yours to try, for its full points.
- The Divider alternates. In round 3, whoever is behind chooses, and points count double.
- **The skill:** split so you're happy with either pile, and plant problems you can solve where your opponent will miss them, so you can steal.

**Dare** (bluffing).
- **5 rounds**, both players at once. Each round both see the same 3 problems, at Tiers 1, 2 and 3.
  1. **Dare:** secretly pick one to send to your opponent. Its stake is its tier.
  2. **Take it or throw it back.** Each throw doubles the stake and passes the problem back, up to two throws (4 × the tier).
  3. **Whoever ends up holding it solves it.** Right, they score the stake. Wrong, the other player does.
- Round 5 is **all in**: every stake starts doubled.
- **The skill:** dare what you can solve and they can't, and know when to throw it back and when they're bluffing.

**Race** (fluency, 3 min).
- **Questions:** both players get the **same stream of Tier 1 questions** from the lobby's scope, in the same order.
- **Scoring:**
  - correct +1;
  - +1 bonus for every 5 correct in a row;
  - wrong −1 plus a 3-second lockout, which discourages guessing.
- **Display:** a tug-of-war bar shows the margin.
- **Winning:** most points at 3:00 wins. Ties go to sudden death.
- **Solo mode:** with no opponent online, a player can race their own best run (a "ghost").
- **Ratings and records:** head-to-head games update Race Elo; solo ghost runs don't. Race also keeps personal bests.
- **Why speed is allowed here:** Race is the one place where speed matters, deliberately limited to retrieval-level questions, as a warm-up and fluency drill.

### 15.6 Architecture for competitive play
- **Server-checked.** In games, answers are checked and recorded by the Worker, which also resolve every round, so the game state can't be edited by a client.
  - Because competitive questions share the practice pool, their answer keys are in the public content bundle. A determined player could look one up mid-game.
  - This is accepted for a small group, like the client-side trust risk (§19). If it becomes a problem, the fix is to move all answer keys server-side.
- **Functions:**
  - **create/join game**;
  - **submit answer:** checked on the server, recording the outcome;
  - **resolve round:** run when every player has submitted, or by a scheduled function when the round timer expires (Campaign turns have no deadline).
- **Firestore:**
  - `games/{gameId}`: mode, map version, scope, players, round and state;
  - `games/{gameId}/orders/{uid_round}`: each player's orders, written by that player and validated by the resolver;
  - `games/{gameId}/messages/{messageId}`: Change of State chat, readable only by its recipients (or everyone, for table chat);
  - only functions write game state. Players write only their own orders and messages.
- **Live updates:** each game has a Cloudflare Durable Object that open pages connect to. It carries typing, the lobby, and start picks, tells pages when something changed, and takes submissions one at a time. Nothing it relays is stored.
- **Cloudflare usage:** game routes use a small share of the Workers free plan (§17.5). No extra production deploys are needed.
- **Balance tooling:** `scripts/frontline_sim.py` runs bot simulations of Change of State and Campaign: Supply troops by tier, strategy win rates, what each tech is worth, the Printing Press rush, one strong or weak player among average ones, and Campaign map size against how often science can win (§15.2–§15.4b).
  - Bots guard their cities in step with what could reach them, split the rest of their army over several targets at once, march it to the front, and gather where the next city is. `check` works every turn out again with the prototype's rules, so the simulated battles can't drift from the game's.
  - Trusted for arithmetic: troops and Insight per turn, how soon a tech or the Scientific Revolution can land, what a tech returns, battle math, and exploits that need no talking.
  - Campaign answers are like a careful student's, in bot and agent games alike. Players take a lower tier when a miss would hurt: a city under threat, one answer short of a tech, or straight after a miss. An answer's luck is rolled twice for half the pay each, so the average is the same as one roll but fewer turns earn nothing.
  - Not trusted for social play. Bots don't negotiate, plan over several turns or read each other, and their social behaviors (ganging up, marching on a scientist, betrayal) are guesses that can swing a result on their own.
  - Alliances, betrayal, Infamy and how science gets stopped are tuned from playtests and, after release, from recorded games (orders are kept, above).
- **Playtest prototype:** `scripts/frontline_play.py` plays Campaign in a terminal, pass and play or by passing the save file round (`--as <name>`). Real Tier 1–4 questions without figures, marked by the player on the honor system, with starts chosen as in the real game, on a random square grid or one of the game's own maps (`--map strait`). No live game or skip votes.
- **Agent playtests:** `scripts/frontline_arena/` runs Campaign games between 3–7 AI players with the prototype's rules and maps, one agent per player choosing their own start, and records results, messages and each player's threat answers (its README has the steps).

### 15.7 Elo ratings
Every player has an Elo rating **for each game mode**: Change of State, Divide, Dare and Race. Every completed game is rated.

**Parameters** (tunable):
- Everyone starts at **1200**.
- The step size **K is 40 for a player's first 15 games** in that mode, when the rating is **provisional** and shown with a "?". After that, K is **24**.
- Ratings never go below 100.
- **Rated games need signed-in accounts.** After 3 rated games in a day against the same opponent (1v1) or the same group (Change of State), more games that day are unrated, so a second account can't farm a rating.

**Tiers:** 200 points each, in the materials of the six highest level tiers (§12.4).

| Tier | Rating | Material |
|---|---|---|
| Novice | Below 1200 | Diamond |
| Beginner | 1200–1399 | Ruby |
| Journeyman | 1400–1599 | Tanzanite |
| Expert | 1600–1799 | Vibranium |
| Master | 1800–1999 | Solarium |
| Grandmaster | 2000 and up | Antimatter |

**1v1 modes** (Divide, Dare, Race) use standard Elo:
- expected score E = 1 / (1 + 10^((R_opponent − R_self) / 400));
- the new rating is R + K × (S − E), where S is 1 for a win, 0.5 for a draw and 0 for a loss.

**Change of State** (3–7 players) uses **pairwise Elo by placement**.
- Every pair of players is treated as a virtual match: the higher-placed player wins, and equal placement is a draw.
- Each player's change is (K ÷ (N − 1)) × Σ over opponents of (S − E), where N is the number of players. This keeps a 6-player game's swing comparable to a 1v1.

**Display and storage:**
- Elo shows with its tier ("Expert 1688") next to names in lobbies, on profiles (current and peak, per mode) and on per-mode leaderboards (§12.2).
- Ratings live in `users/{uid}/ratings/{mode}` (rating, games played, peak, provisional) and are written only by the Worker, never by clients (§15.6).
- Elo is shared across all courses for now. If course scope turns out to matter, ratings could be split per course later (§19).

---

## 16. UI / UX

### 16.1 Visual identity
- **Spelling:** all product copy, content (tutorials, questions, solutions, skill names) and code use standard **American** spelling (practice, color, center, factored, modeling). Mathematical notation still follows WACE conventions (§3.1).
- **Oxford comma:** a list of three or more takes a comma before its "and" or "or" ("Chemistry, Physics, and Methods"), in the same places as the spelling rule. Past papers keep SCSA's punctuation (§8.7).
- **Copy is minimal:** labels over sentences, no explanatory filler on screens; show a number or a status rather than describe it.
- **Non-learning information is data, not sentences.** Design rule, applied everywhere (screens, tutorials, questions, emails): metadata such as dot points, prerequisites, counts, dates, statuses and modes is shown as a bare label, list or chip, never wrapped in a sentence. Write "1.2.2, 1.2.3", not "Dot points 1.2.2 and 1.2.3."; "Local mode: saved in this browser", not "Local mode: progress is saved in this browser."; "No questions yet" with no full stop. Full sentences are reserved for learning content: explanations, worked solutions and the marker's comments on written answers.
- **Dot separators only between twins.** · may join two separate but related facts about one event that are useful in the same way: "New 2 · Duplicates 1" (one pack's cards), "Diamond by 72 · Platinum by 9" (the pity counters). Only where the two stay on one line: where the layout can split them (the result row's XP and ∴), show them side by side instead. Never use it to string a list of rules, a fact and its caveat, or different kinds of information ("Unlimited attempts · no Give up · θ moves at half speed", "80% · keep?"): use a comma, a line break or a short sentence. Never use •. (· as multiplication in formulas is fine.)
- **Say it plainly, in as few words as it takes.** A description says what the student needs to know, not every rule behind it: "Unlimited attempts, but every part must be right", not "Unlimited attempts · no Give up · θ moves at half speed".
- **Tips and other non-learning copy are one phrase, with no full stop.** A (?) tip, tooltip, hint or status (answer feedback included: "Incorrect, 1 attempt left", "Include the units", "Round to 2 decimal places") says what a thing does or what happened, never as a string of short sentences: "Moves up at the end of each school year", not "Moves up by itself. It happens at the end of each school year."; "Couldn't save, try again", not "Couldn't save. Try again." It leaves out caveats, exceptions and lists of rules, and anything not directly about the setting or that the student will find out anyway: "Shows Lemmas and packs", not "Shows Lemmas and packs, which you earn either way". `apps/web/src/lib/copy.test.ts` checks every tip written in the app's components, the Lemma hub's notes, every answer checker message and every line the answer card sets: one phrase, no closing full stop, no · or •, American spelling.
- **Clean and academic:** light theme, minimal, plenty of white space. In the spirit of Khan Academy or Brilliant, but the design is original.
- Rank colors are the main accent: Unranked gray, Bronze, Silver, Gold, Platinum, Diamond.
- **Difficulty colors** are one six-step scale, green, blue, amber, orange, red, then violet: Tiers 1 to 6 wherever a tier is a chip (question headers, question lists), and past paper difficulty from Trivial to Discriminator (§8.7) as chips and colored text. There's a light set and a dark set, picked by whether the page is Light or Dark, including under a Shop color (§13.8). Each step is AA as text and as a tinted chip on every color's surfaces. **Tier 6** (the monthly problem) is special: a flowing violet, magenta and amber chip with a soft glow and white text (static with reduced motion).
- Typography is tuned for math: KaTeX output, and math fields at matching sizes.
- **Fonts:** STIX Two Text for headings, Inter for text, served from the site itself (Fontsource packages, imported in the root layout), never a font CDN: no extra connections before text shows, and no visitor's address goes to a third party.
- **Logo:** Euclid's *Elements* I.1, the first proposition of the first mathematics text: two compass arcs raise an equilateral triangle on a given line, and the triangle's three corners make ∴ (therefore). It stands for building from first principles and reasoning to a conclusion, not recall. In the header it sits before the name in the accent color, so dark mode and an equipped color theme recolor it (`lib/components/Logo.svelte`). The favicon is the same drawing in white on an accent-blue (#3157c8) rounded tile (`static/favicon.svg`); `scripts/make-icons.mjs` renders `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180) and the 192 and 512 icons in `site.webmanifest` from it. `static/logo.svg` is the mark alone, in accent blue.

### 16.2 Home = the tech tree
- After login, the student lands **directly on the tech tree of their default course** (§2.2). The header links each course they're signed up to.
- **Vertical tech tree** (strategy-game style). The draft preview is at https://claude.ai/artifact/VhcVGyVCy3CTTMBeRBUmth.
  - **One map per course:** Year 11 sits above Year 12, and units are stacked top to bottom.
  - **Branching layout:** each unit is a layered graph (dagre-style, with crossing minimization). Sections are compound clusters drawn as soft regions, **not** linear columns, so skills branch the way their prerequisites do. A section is at most four skills wide: a wider one goes on a four-column grid, each skill still below what it builds on.
  - **Nodes** are filled with the rank color (Unranked is hollow), with a short label under each. Keep on-map text minimal. The **shape shows skill size** (§3.2): small circle (Small), circle (Medium), small diamond (Large), large diamond (Cornerstone). The legend above the tree explains both colors and shapes.
  - **Progress ring:** each node's ring fills toward the next rank's color, **linearly in the 0–100 score** from the current rank's floor to the next rank's floor (Diamond: toward θ 2000, score 99.3), so the ring always agrees with the number in the node.
  - **Edges** are suggested prerequisites, drawn as smooth curves routed between nodes (never through a node or label). Only prerequisites **within a section** are drawn all the time, and only they shape the layout, so each section is a compact tree. No lines are drawn between sections. Hovering or focusing a skill lights up its full chain, up and down, in every section, and puts a ring on the skills in other sections that it links to directly. Each section is laid out on its own, choosing the arrangement with the fewest crossings. Cross-course prerequisites appear in the skill panel.
  - **Selecting a skill** opens a compact panel: name, rank, score, θ, summary, suggested first, leads to.
  - Section and unit rolled-up ranks show on the region and unit labels.
- **Table view toggle:** a sortable table of Unit / Section / Skill with rank, score, θ, gate progress (e.g. "Silver 2/3") and question counts.
- The daily problem (tier, streak, solved), the monthly problem (its rating and the month) and Revision, Questions and leaderboard links are tiles above the map, in rows of six (three on narrower screens, two on phones) so no tile sits alone on a row.

### 16.3 Skill page
- Shows rank, score, θ, what the next rank needs, **every rank's floor and gate progress** (e.g. "Gold, θ 1400, 2/3 at Tier 3+", earned ranks ticked), size, dot points covered, suggested prerequisites (with their ranks, for information only), leads to, and the **last five answers** in the skill from the answer history (§16.4b) (date, question, score), linking to History.
- **Learn** opens the skill's tutorial (§3.1): a clean reading view with glossary hovers and links to prerequisite tutorials. On a student's first visit to a skill (never practiced) it is the main button, ahead of Practice, but never required.
- **Practice** is the main action otherwise. There is no tier chooser: the starting tier comes from onboarding (§5.3). **Drop a tier** is the "Easier questions" switch.
- No quiz or Challenge links here: the section quiz, unit quiz and Section Challenge are reached from their nodes on the map.
- **Tabs: Overview and Questions.** Questions lists every question whose skills include this one (practice, quiz and Challenge pools), easiest first: tier badge, name, type, pool, rating, and "Answered" once seen. A row expands to the stem, with the worked solution behind **Show solution**; a practice question has **Practice this**. Showing the solution of an unanswered question is a peek (§16.3a).

### 16.3a Questions page
- `/<course>/questions` lists every question in the course, from a small `question-index.json` built with the content (id, name, skill(s), subsection, section, unit, year, rating, tier, type, response-skill tags, pool, whether it needs a later unit's content). The full question loads only when a row is expanded.
- **Filter** by search text, tier, type (auto-marked or written), tag, year, unit, section, skill, subsection, pool, later units needed, and answered. **Sort** easiest or hardest first, by name, or by tag. **Group** by tier, tag, skill, subsection (in curriculum order), section or answered; a question with several tags or skills appears in each of their groups.
- The subsection filter lists the chosen skill's subsections, or every skill's grouped by skill; choosing another skill clears it. Each row shows its subsection. A skill's Questions tab has the same subsection filter.
- **Show solution.** An expanded row shows the question; its worked solution stays hidden until **Show solution** is pressed. Only that press counts as seeing it: for an unanswered question it records a peek (docs/proposal-solution-peek.md), so answering that question (or that version of a generated one) within 7 days counts as practice only. The note beside the button says so. Opening a row records nothing.
- Filters live in the URL, so a view can be bookmarked or shared. "Answered" comes from local progress: no extra reads.
- **Every question has a `title`** (the build requires one): a short name in title case that says what the question is about ("Grid Paths That Stay Below the Diagonal", "Tangent Meets Radius at a Right Angle"), describing the situation rather than the method, and never naming a number or word that changes between variants or word picks. Titles are unique in a course: a quiz-pool question that would share a practice question's name adds **(Quiz)**, e.g. "Angle in a Semicircle (Quiz)".

### 16.4 Problem screen
- **Header:** tier, rating, calculator flag, skill(s).
- **Body:** stem, diagram, and answer inputs per part.
- Attempts remaining, **Check**, **Give up** (written answers: **Submit for marking**). Iterate Mode (§6.4): an **Iterate** chip, no Give up, and no result row after answering.
- **After resolving:** a result row (outcome, θ and its change, score, rank, **+XP** and, with the economy, **+∴** and any Time Warp on the same line (§13.11), the daily bonus included on the daily problem) on every question screen (practice, quizzes, Challenges, daily, revision, shared problems); worked solution; rank and achievement toasts; Next. A written answer shows the same row under its mark once the mark is applied (it can arrive later; it's kept on the marking job, so it also shows on the marked-answer page). **Tutorial**, **Share** and **Report error** sit above the question; on the practice screen **← Back** returns to the map.
- **Tutorial (implemented)** opens the question's skill tutorial in a side panel (a bottom sheet on phones) that doesn't block the question, so the student can read and answer at once; × or Escape closes it.
- Free-response pending state: "Marking…", with a BYO-key nudge.

### 16.4a Wording: points, not marks
The app says **points** (and **score**) wherever a student sees how an answer was scored: "Written, 5 points", "Score 80%", "Appeal this score". Our rubrics and milestones are not the WACE marking scheme, so the app never calls them marks. The LLM marker writes "points" in its feedback too. ("Marking" for the process, and a student's school "maths mark" in onboarding, keep their usual meaning.)

### 16.4b Answer history and Back
- Every answer a student gives (practice, quizzes, Challenges, daily, revision) is logged in the browser as it's given (localStorage, newest 500 per course): question id, variant and word picks, the answer per part, the attempt each part was solved on, the outcome, and for written answers the marking job.
- **The history follows the account.** Opening History, a skill page or **Previous** adds the answers given on other devices, read from the saved attempts and marking jobs: the newest 200 the first time, then only those since the last read (at most once a minute). Attempts saved before January 2027 have no word picks or mode, so those show the question's default names and count as Practice.
- **Previous**, under the question on the practice screen, steps through earlier answers in that skill (showing when each was answered; **Next** and **Current question** return); the current question stays as it was, half-typed answers included. (**← Back** at the top returns to the map.)
- **History** (`/<course>/history`) lists every logged answer by day, filterable by skill, subsection, mode and result (60% or more, under 60%, still marking). A row expands to the question as it was served, the answers given (marked right or wrong per part, or with the written score and feedback) and the worked solution. **Clear history** hides every answer so far on all the student's devices (`historyClearedAt`); ratings and marks are unaffected.

### 16.4c Share a problem
- **Share** on every question screen (practice, revision, daily, quizzes, Challenges, a shared problem) and on each question in the Questions lists sends a link to **that exact problem**: `/<course>/problem/<question id>?v=<variant>&w=<slot>.<index>,…`. The link carries the numeric variant and word picks, so the person opening it sees the same numbers and names. Nothing is stored; no reads or writes.
- On phones the system share sheet opens; elsewhere the link is copied ("Link copied").
- **Link previews:** pasted into Discord, Slack, iMessage and the like, a link unfurls with a title and a line or two under it. A shared problem shows its title and **Tier 3 of 6 in Combinations, Mathematics Specialist. Can you solve it?** The public pages (home, privacy policy, tutorials, practice questions) are prerendered with their own title, description, `og:title` and `og:description` (§16.5b). Every other page is the app shell, which names no page: for link-preview and search crawlers only, the Worker (`worker/index.ts`, `worker/lib/share-preview.ts`) adds tags naming the page, read from the content files (never Firestore, so no student's name or post appears), or the site's (**Intellectify** and the site description) where there's nothing to name. People get the page unchanged.

  | Page | Title | Under it |
  |---|---|---|
  | `/<course>` | Course name | WACE ATAR mastery practice, skill and question counts (every pool, as the home page counts them) |
  | `problem/<id>` | Question title | Tier, skill, course |
  | `learn` | **<Course> Tutorials** | Tutorial count, what they teach |
  | `learn/<skill>`, `practice/<skill>`, `skill/<skill>` | **Tutorial:** / **Practice:** / skill name | Skill summary (clipped to 200 characters), course, unit and section |
  | `challenge/<section>` | **Section Challenge:** section | Problem count, course and unit |
  | `quiz/section/<id>`, `quiz/unit/<n>` | **Section Quiz:** section / **Unit N Quiz** | Course and unit / the unit's sections and course |
  | `daily` | **Daily Problem** | "A new problem every day, the same for everyone.", course |
  | `monthly` (`?m=` or this Perth month) | **Monthly Problem:** month | Each year group's problem title, Tier 6 and course |
  | `discussions` | **Discussions** | What they're for, course |
  | `discussions/<key>` | **Daily Problem Discussion:** day, or **Discussion:** monthly problem title | Year group and course |

  Each course's home is listed by name in `wrangler.jsonc` (a test checks every course is there).
- Opening the link shows the problem with its skill, to answer like practice (θ, XP, achievements; written answers are marked as usual; history mode "Shared"). If the question has changed since the link was made (a variant or word list no longer fits), it is served with fresh numbers and names and says so. A link without numbers or names (`/<course>/problem/<id>`) serves fresh ones and says nothing.
- **Signed out**, the link shows the question read-only: title, tier and calculator tags, stem, parts and options (as on the worksheet, never the solution), with **Sign in to answer** (to the login page, which comes back here) and **More practice questions** (the skill's worksheet, §16.5c). The crumbs lead to the public practice questions, and there's no Report. A link without numbers or names shows the first variant and words, so every visitor and search engine sees the same question. Its canonical address is `/<course>/problem/<id>`. Signed-in students who haven't finished onboarding (§5.3) still go there first.

### 16.4d The current question stays until answered
- Practice remembers the question it is showing in each skill (id, variant and word picks; in the browser only). Leaving the page and pressing **Practice** again, or reloading, shows the same question with the same numbers and names. Once it is answered (resolved, given up or submitted for marking), it is forgotten and the next visit serves a new one.
- If the question has changed or been removed since, a new question is served.

### 16.4e The answer being typed stays until answered
- Every question screen (practice, revision, daily, quizzes, Challenges, a shared problem) keeps what has been entered so far in this browser: typed answers, the options picked, feature entries and None ticks, and written answers. Reloading or coming back to the same question (same numbers and names) shows them again, on top of an earlier try's answers. Photos waiting to be read are not kept.
- The kept answer is dropped once the question is resolved, given up or submitted for marking, when every box is emptied, and after a week unanswered. A different variant of the question starts empty.

### 16.5 Other screens
- **Profile, Leaderboards, Discussions** (daily/monthly; searchable, never linked from problem screens).
- **Settings**, top to bottom: **Profile** (the display name, and **Edit profile**); **Courses** (§2.2); **General** (checkboxes for **Handwriting pad** (§7.2), **Iterate Mode** with one per course signed up to (§6.4), and **Show rewards** (§13), each with a (?) beside it that says on hover, tap or focus what checking it does; no On/Off rows; then **Light mode color** and **Dark mode color**, menus of Default and the colors owned (§13.8)); **Marking key**: BYO key per provider (stored locally) with **Test key**, which lists the provider's models (nothing marked or charged) and says "Key works", "refused this key" or "Couldn't reach"; **Marking effort**; **Shift keys** ("Mobile only", editable on any device, §7.2).
  - **Display name** (Phase 1): changed in the profile editor (§13.11), which **Settings** links to under **Profile**. 2–30 characters, no banned words (§14.2). Saving updates the account, the profile and the public mirror at once; leaderboards show it within five minutes (their cache). Email sign-ups choose it on the sign-up form. **Google sign-ups** get Google's name by default, so onboarding asks them to choose one (prefilled with Google's name) as its own first step, before the maths mark; existing Google accounts are asked once.
- **Privacy Policy** (`/privacy`): opens without signing in, like the home page (§16.5b) (Google's sign-in screen links to it), and is linked under the login card and at the foot of Settings. It lists what's stored (account, profile picture, placement, progress, written answers with their paste signals, posts, reports, bans, last seen), what stays in the browser, what other students see, each outside service and what it receives (Firebase, Cloudflare, Sightengine, Groq, Gemini, MyScript, and the student's own provider with an own key), and how to ask for data to be seen or deleted (privacy@intellectify.net, within 30 days). **Update it with any change to what's stored or sent**, with its date.
- **Students' own writing** (written answers, previews, history, discussion posts) keeps the line breaks they typed; authored content (questions, tutorials, solutions) uses normal Markdown paragraphs.
- **Onboarding:** the display name (Google sign-ups), then the most recent maths mark, where it's from and the student's year (the starting tier, §5.3, and year group, §5.3a), then **Your courses** (§2.2), then **Iterate Mode** (a switch, default off, §6.4), then a **four-step tour**: the map (colors and shapes), tiers (bands), ranks (floors and gates) and the 0–100 score; **Skip** goes straight to the default course's map. All skills start Unranked.

### 16.5a Paper first
- Questions at **Tier 3 and above**, and **every written question**, show a **"Paper first"** label: they are meant to be worked out on paper, then answered on the site.
- The first time a student meets one, a one-time tip says so (and, for written questions, that the answer can be photographed). "Got it" dismisses it for good, on every device.

### 16.5b Home page and search
- **Home page** (`/`): signed in, it goes straight to the course map. A preview of the visitors' page that opens while signed in is at `/dev/home`. Signed out, it leads with what the site stands for: it was built out of a love for mathematics, philosophy, and problem solving, against the drift to definitions, recall and rote learning, worksheet tutoring and studying just to pass the test. It's in the site's own style, varied section by section so it doesn't read as a template, with plain sentences where something needs explaining (§16.1) and real content and live counts from the content files:
  - **Hero**, left-aligned: the approaches it was built against, in the serif, each crossed out by a red-pen line drawn across in turn (still with reduced motion): "Memorizing definitions", "Rote learning", "Worksheet drills", "Studying just to pass". Then **Made for thinking**, "Intellectify is a practice site for Year 11 and 12 students taking WACE ATAR Mathematics Specialist, Mathematics Methods, Chemistry, or Physics in Western Australia." (the public courses, from the content), and the owner's motivation as a quote, attributed to **Founder**: "I built Intellectify out of a love of mathematics, philosophy, and problem solving, and out of frustration with teaching that asks students to memorize and drill rather than understand." Then **Start practicing** (login) with a text link "Read a tutorial first". On the right (below on phones), the question count as a column addition: in practice, in section quizzes, in unit quizzes and in Section Challenges, ruled off to the total ("questions in all") (from `questions` in `content/index.json`, which the content build writes per course, so every count follows the content on each deploy; the skill and tutorial counts come from the course file the same way).
  - **Something for everybody:** a gallery that scrolls on its own, edge to edge, with one problem from each tier. It opens on the Tier 3 card, already partly past the left edge, and loops on through Tiers 4 to 6, then 1 and 2; it starts moving when it first comes into view. Each visit draws the cards at random (`drawGallery` in `lib/showcase.ts`) from a hand-picked list for every course (`SHOWCASE`, at least two per tier from 1 to 5, auto-marked and written; a test checks they exist) and, for Tier 6, the latest monthly problems. The courses are spread across the tiers, so all four appear in every draw. Numbers and names in a question come from a fixed seed. The prerendered page carries a fixed draw for search engines, and the gallery fades in once the visit's own draw is made. Each card shows the course and "Tier N" (with "monthly" or "written answer" where it applies), the title, and the statement, and links to the problem (a share link, §16.4c) or the monthly page; both send a signed-out visitor to sign in first and back after. Hovering or focusing pauses it; with reduced motion it doesn't move and scrolls by hand. A renamed or removed question drops out.
  - **Six tiers:** the tier table (§4: Recall, Application, Exam standard, Top of the exam, Beyond the exam, Monthly), with a note beside it: the rating moves after every answer and the next question matches it; Tiers 1 to 4 cover what the exam asks and Tiers 5 and 6 go further.
  - **How it works**, six plain sentences: no hints; tutorials explain why each method works; proofs and written explanations are marked with feedback; a rank is only earned at its level; the student decides what to practice; rewards never affect the rating (§1, §3.1, §10, §13).
  - **Skill tree:** the rank key beside the heading, and the real course map, read-only, with example progress in the first course (captioned).
  - **Great thinkers to collect** ("182 cards of mathematicians, scientists, and philosophers, from Antiquity to today, collected as you practice"): one ink-wash portrait from each era (`THINKERS` in `lib/showcase.ts`: Socrates, Brahmagupta, Descartes, Leibniz, Gauss, Noether, Terence Tao; a test checks one per era, in order, each with a portrait), with **Portrait credits** (author, license, source) under them. On phones the row scrolls sideways.
  - **What's covered** ("All four units of the SCSA syllabus, with tutorials for 69 skills and practice questions to print or answer online", linking the tutorials and practice questions indexes): the units and their sections, once per public course under its name. Each course gives its own tutorial count, and past exams only where it has them (§8.7).
  - A closing panel: "Free to use, with no ads. Sign in with Google or email, or try it without an account." with **Start practicing**, then Tutorials, Practice Questions and Privacy Policy. Nothing promises the site stays free.
- **Header, signed out:** **Tutorials** and **Sign in** (hidden on the login page).
- **After signing in**, the login page goes back to the page that sent the student there (`?next=`, a path on this site only), else the course map.
- **Page title:** "Intellectify: WACE Maths, Chemistry, and Physics Practice Questions". **Description** (`SITE_DESCRIPTION` in `lib/seo.ts`): "Free WACE ATAR practice questions, worksheets, and tutorials for Maths Specialist, Maths Methods, Chemistry, and Physics, Years 11 and 12, with instant checking and marked written answers." The layout writes one description tag per page (its load's `meta.description`, or this one), with `og:title` (`meta.title`, or "Intellectify") and `og:description`.
- **Keywords stay out of the page.** Search terms (WACE, ATAR, Spec, worksheet, the course name) go in the title, the description and the structured data, which search engines read. What a student sees stays plain: the name, counts as labels, and at most one short line saying what helps them use the page. No paragraphs written for search engines.
- **Titles name what students search for:** the skill, its section, WACE and the course. A tutorial is "Modulus, argument and polar form: Complex numbers, WACE Mathematics Specialist Tutorial", described as "Free WACE ATAR Mathematics Specialist tutorial on … (Unit 3, Complex numbers): <summary>", with "Mathematics Specialist, Unit 3, Year 12, Complex numbers" above its heading. The tutorials index is "Mathematics Specialist Tutorials for WACE ATAR"; the practice questions are below (§16.5c). Visible headings keep the plain names.
- **Structured data** (schema.org JSON-LD, `jsonLdScript` in `lib/seo.ts`): on the home page a `WebSite` (the site name in results) and a `WebApplication` (educational, in a web browser, price 0 AUD, for WACE ATAR students in Western Australia, Years 11 and 12); on the tutorials index a `Course` listing its tutorials; on each tutorial a `LearningResource`, a breadcrumb trail and a `DefinedTermSet` of the glossary terms it defines (for "what is …" searches); on the practice questions index a `Course`, and on each skill's page a `LearningResource` (a worksheet) and a breadcrumb trail. Each public page has a canonical link on `https://intellectify.net`.
- **Prerendered:** the home page, the privacy policy, each tutorials index, every tutorial, each practice questions index, every skill's practice questions and every topic are rendered at build time (`ssr` and `prerender` in their `+page.ts`, found by following links from the home page), so a search engine reads the title, description and the whole page without running the app. Before this, the page was empty until the app ran, and Google listed the home page as a bare "Intellectify" with no snippet. Their data loads with the page: the home page's at build time only (`+page.server.ts`, so the page carries what it shows, not the content files it was read from), a tutorial's with the page. They show at once, without waiting for sign-in (`isPrerenderedPath`), and Firebase starts only in the browser; signed in, the home page still goes to the course map once sign-in is known. app.html's default `<title>Intellectify</title>` is dropped from a page that sets its own (`hooks.server.ts`). `apps/web/scripts/check-build.mjs` fails the build if a public page is missing, or lacks text of its own or exactly one title, description, `og:title` and `og:description`. Branch previews prerender only the home page, the privacy policy, the manual, both indexes, and the practice questions; tutorials, topics, and past papers load in the browser there, to build faster (`PRERENDER_REFERENCE` in `lib/backend/context.ts`). CI and production build and check every page.
- **Change of State manual** (`/manual`, [`change-of-state.md`](change-of-state.md) §12.1): public and prerendered too, but `noindex` and out of the sitemap until the game can be played.
- **Indexing:** the home page, the tutorials (§3.1), the practice questions (§16.5c), the topics (§16.5d) and the privacy policy open without signing in, so they're the pages in search. A shared problem opens read-only (§16.4c), so a search result for one shows the question, not a sign-in form. Every other page sends signed-out visitors to the login page, which is `noindex`, so those addresses stay out of results rather than showing as copies of a sign-in form.
- **robots.txt and sitemap.xml** come from the Worker (`worker/lib/robots.ts`). On `intellectify.net`: everything allowed except `/api/`, `/admin`, `/dev` and `/__/`, and the sitemap: the home page, the privacy policy, and each course's tutorials and practice questions, each after its index (read from the content files). On any other host (branch previews): `Disallow: /` and no sitemap, so previews are never indexed.
- **Search Console** (owner, by hand): verify `intellectify.net` as a domain property and submit `https://intellectify.net/sitemap.xml`.

### 16.5c Practice questions (worksheets)
Public pages of practice questions, one per skill, for students to read or print and for search ("wace practice", "spec worksheets"). The site is against worksheet drills (§16.5b), so on screen they're **practice questions**; "worksheet" is in their titles and address, where students search for it.
- **Index** (`/<course>/worksheets`): **Mathematics Specialist Practice Questions**, the question and skill counts, "Easiest first, to print or answer online. Each skill also has a tutorial." (linking the tutorials), then every skill with practice questions by unit and section, with its count.
- **A skill's page** (`/<course>/worksheets/<skill>`): course, unit, year and section above **<Skill>: Practice Questions**, the count and tier range, then **Print**, **Tutorial** and **Practice this skill**. Every practice question follows, easiest first: number and title, "Tier 3, Calculator-free" (or Calculator-assumed, and Written for a written answer), the stem, the parts and any options (A, B, C…), and **Answer online**, a share link (§16.4c) to that exact version. Signed out, the links go through the login page. At the foot, the section's other skills and the index. Printing hides the header and buttons.
- **No solutions or answers**, and no section quiz, unit quiz or Challenge questions: only what a skill's Questions tab shows before **Show solution** (§16.3). Each question is shown as one fixed version: its first variant and the first word of each word list.
- Each page is prerendered from the content files at build time (`+page.server.ts`, so the page carries the questions as shown, not the files with their solutions), listed in the sitemap, and checked by `check-build.mjs`. A tutorial links to its skill's practice questions.
- Titles: "Component form Practice Questions and Worksheet, WACE Mathematics Specialist"; the index: "Mathematics Specialist Practice Questions and Worksheets for WACE".

### 16.5d Topics
One public page per syllabus section (`/<course>/topics/<section>`), for searches that name a topic rather than a skill ("vectors mathematics specialist", "complex numbers wace"). A section has one once any of its skills has a tutorial or practice questions.
- Course, unit, year and section code above the section's name, the skill and practice question counts. Then each skill in syllabus order: its name (linking its tutorial, else its practice questions), its summary, and **Tutorial** and **N practice questions** where they exist. At the foot, the unit's other topics and both indexes; signed out, **Start practicing**.
- Linked from the home page's What's covered (each section name), the section headings of both indexes, and the section name above each tutorial and skill's practice questions.
- Title: "Vectors in the plane: WACE Mathematics Specialist Tutorials and Practice Questions"; described as "Free WACE ATAR Mathematics Specialist tutorials and 189 practice questions on vectors in the plane (Unit 1, Year 11): <skill names>." Structured data: a `CollectionPage` listing the skills, and a `BreadcrumbList`.
- Prerendered, listed in the sitemap after the tutorials index, and checked by `check-build.mjs`.

### 16.6 Platform and accessibility
- Responsive web app, desktop-first but usable on phones and tablets. Stylus input is supported on tablets.
- Keyboard-navigable; color is never the only rank signal (labels and icons too).
- **Accessible maths (implemented):** screen readers hear every answer field through MathLive's live region; **Ctrl+Alt+S** reads a field's maths aloud with the browser's own voice; KaTeX output includes MathML.

---

## 17. Architecture

### 17.1 Stack
| Layer | Choice |
|---|---|
| Frontend | **SvelteKit** (TypeScript), static adapter |
| Native (later) | **Capacitor** wrapping the same build |
| Math | MathLive (input), CortexJS Compute Engine (parse/eval), KaTeX (render) |
| Handwriting | MyScript iink (Cloud REST, free tier), via `/api/ink`; a vision model when its quota runs out |
| Auth | Firebase Auth (Google + email; anonymous to try it: 5 questions, then sign up or log in with progress kept (§2.1a); no limit on deploy previews; kept off public leaderboards) |
| Database | Cloud Firestore (Spark free plan) |
| Hosting | **Cloudflare Workers** with static assets at **intellectify.net** (app + content bundles; §17.1a) |
| Server functions | **The same Worker**: `/api/mark`, `/api/transcribe`, `/api/ink` (hold the marking, photo and handwriting keys as Worker secrets), and `/api/monthly/mark`, `/follow-up`, `/solution` (open sealed monthly problems with `MONTHLY_PRIVATE_KEY`); Phase 3 adds game creation, server-side answer checking and round resolution (§15.6) |
| Offline tooling | Node/TS scripts + Python (SymPy) for verification |

### 17.1a Hosting (implemented)
- **One Worker** (`wrangler.jsonc`, `worker/index.ts`) serves `apps/web/build` as static files, the prerendered public pages included (§16.5b). `index.html` is the prerendered home page, so static assets run in `"none"` not-found mode: a path that isn't a file runs the Worker, which serves the app shell (`200.html`) with status 200, or a 404 under `/content/`, `/_app/` and `/mathlive/` and for anything but GET and HEAD. `/api/*`, the pages with link previews (§16.4c), `robots.txt` and `sitemap.xml` (§16.5b) and Firebase Auth's paths run Worker code first; every file, the tutorials included, is served without it.
- **Sign-in domain:** the Firebase `authDomain` is **intellectify.net**, so Google's sign-in screen names our site. The Worker passes `/__/auth/*` and `/__/firebase/*` through unchanged to `intellectify-4357c.firebaseapp.com`, where Firebase's sign-in handler lives. This needs intellectify.net in Firebase Auth's authorized domains, and on the Google OAuth web client `https://intellectify.net` as a JavaScript origin and `https://intellectify.net/__/auth/handler` as a redirect URI. Previews and local dev sign in through intellectify.net too.
- **API routes** take POST only, except `/api/picture` (others get 405; unknown `/api/*` paths 404). Marking reads question files from the Worker's own static files, never from the request or over HTTP.
- **Secrets** (Worker settings): `GROQ_API_KEY`, `GEMINI_API_KEY`, `MYSCRIPT_APPLICATION_KEY`, `MYSCRIPT_HMAC_KEY`, `SIGHTENGINE_API_SECRET`. `SIGHTENGINE_API_USER` is a plain variable in `wrangler.jsonc`, for production and previews. Optional variables: `GROQ_MODELS`, `TRANSCRIBE_MODELS`, `FIREBASE_PROJECT_ID`. `MARK_SKIP_AUTH=1` is for local testing only. Secrets are set in the dashboard, never in `wrangler.jsonc` (the repository is public); `keep_vars` stops a deploy from deleting plain variables set there.
- **Builds:** Cloudflare Workers Builds, connected to the GitHub repository; Node 22 (`.node-version`). `main` deploys production (`npx wrangler deploy`). Other branches build a Worker Preview (`npx wrangler preview`) at `<preview name>.preview.intellectify.net`, built with `deploy-preview` context (no anonymous limit, §2.1a). A push that changes only `docs/`, `.claude/`, `.github/`, `README.md`, or `CLAUDE.md` builds no preview (Worker settings, Build watch paths), since each build uses the account's monthly build minutes. Previews don't inherit production secrets: the same five are set once as the **Previews Base** (Worker settings, Variables and secrets), which each new Preview copies.
- **Profile pictures** are kept in Durable Objects, one per student (`worker/lib/picture.ts`, [`change-of-state.md`](change-of-state.md) §11.1). The class is declared in `wrangler.jsonc` under `migrations` and reached through `ctx.exports`, so there is no binding or storage to set up, and each Preview gets its own empty store.
- **Old address:** `intellectify-klkn.netlify.app` answers every path with a 301 to the same path on intellectify.net (`netlify.toml`). Browser storage and sign-ins belong to each address, so people sign in again once on the new one; an anonymous trial left on the old address isn't carried over.

### 17.2 Client-side logic
- **Saved progress is never overwritten by a failed or stale load (implemented).** Progress that is later saved back (profile, course progress, achievements, Challenge progress, marking jobs) is read **from the server only**, never Firestore's local cache: at sign-in the app writes the "last seen" fields, which leaves a partial copy of the profile in the cache, and a cached read on a slow connection once returned that partial copy as the whole profile, resetting a student. Loading retries twice (after 0.6 s and 1.8 s; a read straight after switching from an anonymous session to a real account can go out with the old sign-in and be refused). If it still fails, that session saves nothing (no XP, daily record, public mirror, counters, skill states or achievements), skips onboarding, and a banner says so with the error code and a Reload button. XP is saved by increment; the daily record, the activity counters and the public mirror are saved whole, so before saving them the app reads the latest saved profile, keeps the newer daily record and the higher XP, and adds what was done here since the last save to the saved counters: an out-of-date tab or device never lowers them, and work on two devices is counted in full. XP that couldn't be saved is sent again. **Sign-in writes nothing until the profile has loaded:** the "last seen" name and email are saved only after the load, because written at sign-in, at the same moment, they let Firestore answer the load with just those few fields (it reran onboarding and granted a second visit bonus). The app also waits for Firebase to restore the session before deciding whether anyone is signed in, and a profile that looks new (no maths mark, never visited) is read once more, 1.5 s later, before it is believed. Two more guards: **Firestore rules refuse any write that lowers XP** on `users/{uid}` or `publicProfiles/{uid}` (the whole batch fails, so the counters saved with it are kept too), and the app **checks for a new deploy every minute** and loads it at the next page change, so a tab never keeps running an old version.
Answer checking, θ updates, rank, gate and roll-up computation, question selection and achievement evaluation all run **on the client**. Results are then synced to Firestore. Firestore security rules ensure a user can only write their own documents.

### 17.2a Several devices
What a student does on one device shows on the others, and no device undoes another's work.

- **Change mark:** every save of progress also stamps `changedAt` and `changedBy` (the tab's id) on `users/{uid}`. Each open page listens to that one document (server copies only). When another tab or device stamps it, each store reads just what it needs: skill states and marking jobs changed since the last read, the economy, achievements, an open Challenge and entered past papers. A hidden page waits until it's shown.
- **Coming back** to a page (at most once a minute) or online reads the latest and sends whatever couldn't be saved.
- **Timing:** settings show on other open devices within a second, purchases and picks within three, and answers, XP and ranks within about 15 (the batched save, §12.2).
- **Changes show at once** and are held over the saved copy until the server confirms them; a failed one is sent again. Settings with an entry per course or marker save only the entry changed.
- **Before an answer is scored,** the latest saved states of its skills are read (3-second limit), so it builds on answers given elsewhere.
- **Display name:** the saved profile's name wins over the sign-in account's copy, so a save that fails halfway can't leave two names.
- **Profile picture:** `pictureAt` changes with each save or removal, so an open profile page loads the new one.
- **Kept per device on purpose:** the student's own marking key (§10.4), the question practice is showing and half-typed answers (§16.4d–e; syncing them would cost a write per question), attempts used on an unresolved question, the map or table view, the last Lemmas tab, and the keypad's open state and tab.
- **At the same moment:** packs and purchases made on two devices within the same seconds all count (§13.10).

### 17.3 Firestore data model (sketch)
```
users/{uid}                                              profile, settings (incl. Iterate Mode per course), courses signed up to and the default course (§2.2), total XP (§12.4), year group and WACE Rewind (§5.3a), marking effort, handwriting pad, historyClearedAt, pictureAt, change mark (§17.2a)
users/{uid}/ratings/{mode}                               Elo per game mode, written by functions only (§15.7)
users/{uid}/courses/{course}                             rolled-up ranks (for the hidden buffer)
users/{uid}/courses/{course}/skillStates/{skillId}       θ, rank, gateCounts[1..6], seen ids, counts
users/{uid}/courses/{course}/responseSkillStates/{rsId}  θ, rank, gateCounts
users/{uid}/courses/{course}/attempts/{attemptId}        question id/version/variant, word picks, mode, answers, outcome, Δθ, ts
users/{uid}/courses/{course}/challenges/{sectionId}      Section Challenge progress
users/{uid}/courses/{course}/meta/achievements           achievement counters and earned dates (§12.1)
users/{uid}/meta/economy                                 Lemmas earned/spent, theorems, institutes, Conjectures, packs, cards, cosmetics, titles (§13.10)
users/{uid}/pastPapers/{course}                          self-marked past paper points per year and part (§8.7)
users/{uid}/markingJobs/{jobId}          pending/complete, provider, result, effect, appeal, paste signals; submission, credit, keep/resubmit decision, next/previous job (§6.3), updatedAt, lease (§10.2)
publicProfiles/{uid}                     display name, ranks, achievement points, leaderboard aggregates
bans/{uid}                               at, until (null: no end), by; monthly problems and leaderboards (§12.2a)
monthly/{course}-{yyyy-mm}-y{year}/students/{uid}   name, best milestones, points, submission counts, follow-up check, review (moderators only write it)
monthly/{key}/students/{uid}/submissions/{id}      answer, mark, marker, paste signals (the student and moderators only)
discussions/{day}:{course}:{year}        post count, last activity, posts' text (search)
discussions/{key}/posts/{postId}         uid, name, body, at, parent (null, or the post a comment is on)
reports/{reportId}                       uid, name, course, kind, target, variant, words, tier, note, at, status
```

Leaderboards read `publicProfiles` once per tab every five minutes and sort in the browser, which is fine at small-group scale. The daily problem needs no documents: it's picked from the date (§8.5), and the solved days live in the profile's daily record.

### 17.4 Repository layout
```
apps/web/              SvelteKit app
packages/engine/       rating, selection, ranks, roll-up, level, economy, school calendar (pure TS, unit-tested)
packages/game/         Change of State rules: orders, battles, alliances, bots, forecasts, win warnings (pure TS, unit-tested, §15.2–15.4a)
packages/checker/      answer checkers, intervals, form rules
packages/content/      content schema and build, diagrams (spec → SVG), marking prompts, verify runner, batch question generator (generate/)
content/curriculum/    <course>/course.yaml + <version>.yaml
content/syllabus/      source PDFs (gitignored)
content/questions/     <course>/<unit>/<section>/<skill>.yaml
content/tutorials/     <course>/<skillId>.md (one per skill) + glossary built from them
content/schedules/     course outlines by school week (§8.5)
content/change-of-state/manual/   the Change of State manual, one Markdown file an article (change-of-state.md §12.1)
content/calendar/      <year>.yaml: term dates, semesters, exam periods (§8.6)
content/cards/          <era>.yaml: collectible cards by era (§13.7)
content/economy.yaml, achievements.yaml, response-skills.yaml, words.yaml, banned-words.txt
scripts/               Change of State prototype (frontline_play.py) and the games the rules package is checked against (frontline_fixture.py); SymPy verification (verify_questions.py, verify_geometry.py); Lemma economy simulation (economy_sim.py, §13.3); archive look tokens (archive_tokens.py, §13.11); table of contents (spec_toc.py); targeted checks for `pnpm check` and CI (checks.mjs, checks-plan.mjs)
worker/                Cloudflare Worker: index.ts (routes), lib/ (mark, transcribe, ink, picture, share-preview, robots)
netlify/               redirect page for the old Netlify address
```

### 17.5 Free-tier budget notes
- Firestore Spark: 50k reads / 20k writes per day. That's comfortable for a small group, because content is served from the CDN, not Firestore.
- Cloudflare Workers free plan: 100,000 Worker requests a day and about 10 ms of CPU per request; static files don't count as Worker requests, and time spent waiting on the marking models isn't CPU time. Merging to `main` is the release step.
- Netlify free plan (redirect only): it rebuilds only when `netlify.toml` or `netlify/` changes, so it costs no deploy credits day to day.
- Groq free tier (marking) and Gemini free tier (photos and the handwriting fallback): rate-limited, so the client retry queue absorbs bursts.
- MyScript: a shared monthly quota (2,000 requests); past it, the AI reader takes over until next month (§7.2).

---

## 18. Phasing

| Phase | Deliverable |
|---|---|
| 0: Framework | Repo scaffold, engine + checker packages with tests, content schema + build, auth, tech tree + table view, problem screen, Firestore sync |
| 1: Specialist Unit 1 (full depth) | Curriculum for all of Specialist; Unit 1 tutorials (one per skill) and questions at full depth (per skill size, §3.2); glossary; LLM marking; quizzes; Section Challenges; daily problem; achievements; global level and XP; leaderboards; discussions; word variety in word problems (§9.6); no repeats near the student's level (§5.7); Questions tab and page (§16.3–16.3a); local answer history and Back (§16.4b); Exam and Custom Revision (§8.5a); leaderboards and profiles (§12.2–12.3); daily-problem discussions with spoilers and a banned-words list (§14); share a problem by link (§16.4c). **Owner tests before continuing.** |
| 2: Specialist Units 2–4 | Error reports (§11.4), school calendar files, all answer formats, handwriting, paste detector (done); tutorials and questions for the remaining units; first monthly Tier 6 problems (Year 11 and Year 12) |
| 3: Competitive play | Change of State on three hand-made maps with chat and server-resolved orders: Campaign, the main mode (growing cities, a tech tree, alliances), and Live, the 1v1 minigames Divide, Dare and Race, Elo ratings for every mode, server-side answer checking for competitive questions (§15) |
| 4: Methods | New curriculum + content; cross-course prerequisites become live links |
| 5: Chemistry, Physics | Answer types and skill trees (done); tutorials and questions (`docs/science-questions.md`) |
| 6: Native apps | Capacitor iOS/Android builds |

---

## 19. Open questions, risks and decisions

**Resolved**
- *Drop a tier:* non-destructive selection shift (§5.3, §5.7). Rank loss only happens through the hidden per-rank buffer (§5.4).
- *Gate threshold:* outcome > 0.6 (§5.4).
- *Pasting:* blocked from outside the site in every answer, not just monthly ones (§7.2).
- *Score anchor:* reference rating 1425 (§5.2).
- *Monthly free-tier cap:* generous (20 per day to start), tuned as usage shows (§8.6). It's counted in the browser, so a determined student could get round it; a lent key has no cap.
- *LLM strictness:* the marker and appeal prompts are strict (§10.1, §10.3).

**Accepted risks (handle as they come)**
1. **Free-tier fragility:** Gemini and MyScript free tiers can change or vanish. Mitigations are the BYO key and keyboard fallback.
2. **Same-model appeals:** these can still be swayed by a persuasive wrong argument despite the strict prompt. Monitor appeal outcomes.
3. **Syllabus changes:** the Methods review may resurface. Each change is handled by hand when it arrives (§3).
4. **Client-side trust:** practice ratings and leaderboards can be spoofed by a determined user. This is accepted for a small group; revisit if the platform opens up. Competitive games are checked and resolved on the server, but their questions share the public practice pool, so answer keys can still be looked up (§15.6).

**To tune in Phase 3 playtesting**
- Change of State: phase timers, number of years, troops per tier, the wrong-answer lockout, the Tier 1 cap, the gift cap, city income, neutral garrisons, and the outright-win line (§15.2–§15.4b).
- Change of State map balance: start strength, checked by bot simulation, then live win rates (§15.2).
- Campaign: map size, the science alert points, the Falls a fallen science city must be held, city-state troops, growth, arming up and strike-back, turn count, questions per turn, troops and Insight per tier, city growth, tech costs and effects, fort and colony costs, Bombard strength, the alliance length and Infamy ranges, Infamy strength and end-of-game penalty, the sacking share, the outright-win line, and how often science victories happen, by start and by ability (§15.4a).
- Minigame round counts and time banks (Easy and Hard), Divide's tiers and steals, Dare's throw limit and stakes, Race lockout and bonus values (§15.5).
- Elo K-factors and provisional period (§15.7); whether Elo should be split per course.

**To tune in Phase 1**
- XP values and the ~450 XP/hour assumption, checked against real usage so that level 500 stays at roughly 670 hours (§12.4).
- Iterate Mode's factors (gains × 0.5, losses × 0.25), decay (× 0.9) and floor (0.2), checked against Iterate students' later first-try rates. A simulation put Iterate θ about +100 to +140 above ability after 100–200 questions (normal mode +45 to +70); the owner judged that acceptable because Iterate students spend longer and improve as they go. If θ proves inflated, the first levers are a larger loss factor or a lower floor (`docs/proposal-iterate-mode.md` §13).

**To tune when the economy ships**
- Lemma rates, institute and Conjecture costs and outputs, and the Time Warp (against the calibration targets in §13.3, including Rank-into-Rank after about 1.5 years of 1.5 hours a day, with bought packs), theorem costs and effects, corollary sizes, Axiom thresholds, pack sources, odds, pity (80 packs) and shop prices, per-era pack prices, and the staff-slot schedule (copies per extra slot and the cap, §13.3) (§13), so that an era set takes weeks, not days, and the whole collection stays a long-term goal.

