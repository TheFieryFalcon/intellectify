# Rating Criteria for Specialist Questions (Year 11 WACE)

Every question gets a rating d, and the tier comes from the rating (SPEC §4). Rate what the question demands of a student who has learned the course up to that skill. Never rate by a question's position in a file, by how many hard questions a pool needs, or by how long the solution is.

A requested tier is a target for the question, never for the rating. Write the question, then rate it as if someone else had written it. If it lands below the tier you wanted, make the question harder or keep the lower rating; never round it up into the band. Past batches came in about 100 too high, mostly on questions that apply a method the tutorial teaches.

The question generator (`pnpm generate`, SPEC §11.5) puts this file in its prompt word for word.

## 1. The scale

**Tier 1, 1000 to 1249: recall.** One definition, one formula, or one routine step. Examples: evaluate C(9, 2); the angle at the center is twice the angle at the circumference, find one angle; add two vectors in components; how many PINs of 4 digits.

**Tier 2, 1250 to 1399: routine application.** Two or three standard steps of a method the student has practiced, with no choices to make. Examples: a committee with exactly 2 women; tape two letters together and arrange; the alternate segment theorem followed by an angle sum; find k so that two vectors are perpendicular; a scalar projection.

**Tier 3, 1400 to 1549: a typical WACE exam question.** The student chooses between methods, combines two or three ideas, or splits into a few cases. Examples: "at least" committees done by the complement or by cases; a three-set inclusion–exclusion count; intersecting chords with a quadratic; the angle between vectors from given lengths (|a − b| known); relative velocity on two bearings.

**Tier 4, 1550 to 1699: the hardest WACE exam questions.** A step the student has to see: an auxiliary construction, a converse, a non-obvious case split, a substitution (such as giving each child one sweet first), an extraneous root to reject, or a lemma proved along the way. Examples: groups that have no labels (divide by the repeats); derangements of 5 by inclusion–exclusion; the circumradius of an isosceles triangle; closest approach of two moving particles.

**Tier 5, 1700 to 1999: beyond the exam.** An unfamiliar setting or a genuine idea, or several Tier 4 steps combined. It never needs knowledge the course hasn't taught, and never goes beyond first-year university level. Examples: the smallest number with exactly 24 divisors; the reflection trick for the shortest path via a line; counting numbers that aren't perfect powers (overlaps by least common multiple of the exponents); Ptolemy's theorem. Within the challenge grades: 1700 to 1849 is yellow, 1850 to 1899 red, 1900 to 2000 black (very hard).

**Tier 6, 2000 and up: monthly problems only.** Do not generate these unless asked.

## 2. How to rate a question

(a) Write the shortest correct solution a strong student would write. Count the ideas, not the lines. A step a student would do automatically (expanding brackets, a·a = |a|², arithmetic) adds nothing.

(b) Find the hardest single step, and ask whether it is something the course practices (Tiers 1 to 3), something a good exam would make you find (Tier 4), or something that needs an idea the student hasn't been shown (Tier 5).

(c) Pick the tier from that hardest step, then place the rating within the band by how much else the question needs: the number of steps, the cases to keep track of, and the chance of a slip.

(d) Apply these adjustments:

- A hint or given fact in the stem lowers the rating, because it removes a step. For example, "You may use that x^k − 1 = (x − 1)(...)", "Because the slanted sides are equal, the angles at A and B are equal", or a stated method such as "use the tangent–secant theorem".
- Bookwork is 100 lower, and the question is marked `bookwork: true`. This means reproducing a proof the course itself teaches, such as the perpendicular from the center bisecting a chord, the tangent–secant theorem, or the vector proof of the angle in a semicircle. Proving the same result by an unfamiliar route is not bookwork.
- Multiple choice is not automatically easier, but if the options let a student test each one, rate the testing, not the full derivation.
- A calculator-assumed question is not harder for needing a calculator. Rate the reasoning.

(e) Check for consistency before finalizing. Find the calibration anchor (§6), from the question's own unit when §6 lists one, and the existing questions closest to the new one (same skill, same method) and make sure the rating sits sensibly among them. A question that follows a tutorial's worked example with new numbers is Tier 1 or 2, however long it is. Identical problems with different numbers must have the same rating, within about 20. A variant that only changes numbers keeps the rating.

## 3. Auto-marked questions

Rate the work needed to reach the answer.

- One formula or one definition: Tier 1.
- A standard procedure with two or three steps: Tier 2.
- Choosing the approach, such as complement versus cases, or adding up several cases: Tier 3.
- A setup that has to be seen: Tier 4. Examples are unlabeled groups (divide out the repeats), a cap on a sharing count (inclusion–exclusion on top of the dividers method), an extraneous root to reject, or a construction such as dropping a perpendicular or reflecting a point.
- A real idea: Tier 5. Examples are a recurrence (domino tilings), an extremal or reflection argument, overlaps found by least common multiple, or a bijection.

A multi-part question is rated by its hardest part, plus a little if the parts build on each other.

## 4. Written questions (proofs and explanations)

Rate the proof the student must produce, not the rubric's point count.

- Tier 2: one taught fact applied directly, such as the angle in a semicircle giving 90° and then an angle sum, or writing the converse and giving a counterexample.
- Tier 3: chaining two or three taught facts with no construction, such as equal tangents plus an isosceles triangle plus an angle sum.
- Tier 4: needs a construction (join a radius, drop a perpendicular, extend a line), a converse (for example, that four points are concyclic), a proof by contradiction or contrapositive the student has to set up, a case split by remainder, or an untaught lemma proved on the way.
- Tier 5: several of those together, or an idea the student hasn't met. Examples are descent (no solutions to a² + b² = 3c²), pairing divisors d and n/d, Miquel's theorem, or a vector identity that needs a clever origin or choice of vectors.

A stated method lowers the rating ("Prove by contradiction", "Use vectors", "Use the tangent–secant theorem"). So does giving the key fact in the stem.

## 5. Rules a rating must not break

- **Only facts the course has taught.** A question may rely only on facts from the syllabus up to that skill, its tutorials, and core Years 7 to 10 geometry and algebra: angles at a point and on parallel lines, angle sums, congruence and similarity tests, Pythagoras, isosceles triangles, parallelograms. Any other fact must be stated in the stem, or the solution must prove it in a line or two. Examples of facts that need this: an isosceles trapezium has equal base angles; a rhombus's diagonal bisects its angle; points equidistant from A and B lie on the perpendicular bisector. Difficulty comes from insight, never from recalling something obscure.
- **Never raise a rating to fill a quota.** If a pool is short of hard questions, write harder questions. The quotas are: Challenge problems must be Tier 4 to 5; each skill needs at least 3 Tier 5 questions; quiz pools need a tier mix.
- **Response-skill ratings follow the question rating.** Set each one near the question rating: calculation about 50 below, reasoning or proof about 10 below, clarity about 50 below, synthesis about 0 to 20 below, reading about 40 below. Include only the skills the question actually exercises. Cross-skill questions must include synthesis, and questions with numeric answers must include calculation.
- **The rating is an estimate.** When unsure between two tiers, choose the lower one and say why in a note. Inflated ratings do more harm than deflated ones: they make the top ranks impossible to reach and make students' ratings look worse than their work deserves.

## 6. Calibration anchors

- 1050: evaluate C(n, r).
- 1200: a tangent from a point given the distance to the center and the radius.
- 1300: a committee with exactly 2 of one group; a cyclic quadrilateral angle from opposite angles.
- 1380: at least one of a group (complement).
- 1420: a three-set Venn count; the radius from a tangent and a secant through the center.
- 1450: tape vowels together and arrange; the angle between two vectors from |a − b|.
- 1500: a vector projection used to find the distance to a line through two points.
- 1550: a circle through two corners of a square, touching the opposite side; a regular pentagon diagonal angle.
- 1600: derangements of 5; the vector projection of a found from the projection and the length.
- 1650: no equal neighbors in 112233 by inclusion–exclusion; the slowest interception speed with a given relative setup.
- 1700: points on y = x² are never collinear (proof); every vector can be written as λa + μb in exactly one way (proof).
- 1760: no number followed by the next one up (inclusion–exclusion with glued blocks); squares have an odd number of divisors (iff proof).
- 1800: a² + b² = 3c² has no solutions (descent); numbers that aren't perfect powers.
- 1880: how close a slower ship can get (relative velocity and a tangent to a circle of velocities); perpendicular diagonals and a midpoint (Brahmagupta).
- 1950 to 1999: Ptolemy's theorem; C(2n, n) is divisible by n + 1.

Unit 2 (trigonometry, matrices, real and complex numbers):

- 1080: the exact value of sec(5π/6).
- 1150: multiply two complex numbers.
- 1270: solve a 2 × 2 system with the inverse matrix.
- 1280: divide by a complex number (multiply by the conjugate).
- 1300: cos²(π/8) from a double-angle identity.
- 1350: a rotation about the origin found from one point and its image.
- 1390: ((1 + i)/(1 − i))¹⁰.
- 1420: sec²x = 2 tan x on [0, 2π].
- 1450: A + B exactly from tan A = 2 and tan B = 3 (both acute).
- 1480: solve XA = X + B (factor out X on the correct side).
- 1500: every z with z z̄ − 2iz = 7 − 4i.
- 1580: the four solutions of z⁴ = −4; a square from two opposite vertices in the complex plane.
- 1620: z⁴ + 4 as a product of two real quadratics.
- 1700: when two reflections through the origin commute.
- 1760: no ordering of the complex numbers is compatible with + and × (proof).

Unit 4 (integration, differential equations, statistical inference):

- 1030: the standard deviation of the mean of 81 values from σ = 9.
- 1060: ∫ sec² 3x dx.
- 1150: a 95% confidence interval for μ from x̄, s and n.
- 1270: P(X̄ > 103) for a sample of 100 by the Central Limit Theorem.
- 1300: dy/dx = 2x(1 + y) through the origin; sand poured onto a cone whose height equals its radius.
- 1360: an inverse normal cut-off for a sample mean.
- 1400: μ found from a stated probability for X̄; the area between x = y² − 2y and the y-axis.
- 1450: ∫ (1 + tan x)² dx from 0 to π/4; the distance to reach half the terminal speed under a = 2 − v²/8.
- 1480: a separable equation solved with partial fractions, the absolute value removed with care; μ and σ from two probabilities for X̄.
- 1500: the distance to reach half the terminal speed under linear resistance (v dv/dx, then divide before integrating).
- 1560: ∫ tan⁴x dx from 0 to π/4; ∫ 1/(1 + cos x) dx.
- 1580: the smallest starting stock that survives harvesting; when a separable solution blows up.
- 1640: the volume under f with f f′ = x and f(0) = 1; simple harmonic motion cut short by a rebound.
- 1720: when a cosine oscillator and a shifted one first meet.
- 1800: the volume inside two crossing cylinders.
- 1880: the most salt ever in the second of two tanks in a row.
- 1920: ∫ ln(1 + tan x) dx from 0 to π/4.

## 7. Methods questions

Sections 1 to 6 describe Specialist. Methods uses the same bands, except that **a Methods Tier 5 is only as hard as a Specialist Tier 4** (SPEC §4). When you rate a Methods question at 1700 or more:

- Compare it with the Specialist anchors from 1550 to 1699 in §6. If it is harder than those, it is too hard for Methods: make it easier, don't raise its rating. If it is about as hard, leave it alone: a proof, letters in place of numbers, long algebra or no guiding parts don't make it too hard.
- It has one idea the student has to see. It isn't several such ideas combined, and it isn't an olympiad problem or a famous puzzle whose trick has to be known.
- Order questions within 1700 to 1999 by difficulty. Practice questions are mostly 1700 to 1800. Only the last problems of a Section Challenge go above 1850, and they are as hard as a Specialist question near 1690.
- A Methods Tier 4 is one of the hardest questions on a Methods exam, and is easier than every Tier 5 in its skill.

Ways to make a question easier while keeping its idea: ask for a middle result in an earlier part; state the key fact, or say what to consider; use small numbers in place of a general n; drop a case or a part; ask for a value in place of a proof.
