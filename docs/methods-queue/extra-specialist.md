# Extra Specialist Questions

Rules: `docs/methods-queue/README.md`. Opens when every game in `games.md` is finished or blocked and its Findings are written.

Claim: free

| Skill | Added (UTC) | Question IDs |
|---|---|---|
| `spec.geometry.circle-problems` | 2026-12-24 20:10 | `circles-on-two-sides`, `midpoints-of-chords-through-a-point`, `point-below-an-equilateral-triangle`, `chord-shared-by-two-circles`, `diagonal-from-four-sides` |
| `spec.vectors-2d.applications` | 2026-12-24 20:10 | `hat-under-the-bridge`, `with-the-wind-or-across-it`, `same-bearing-an-hour-later`, `smallest-second-pull`, `swim-then-walk-back` |
| `spec.trigonometry.compound-angles` | 2026-12-24 20:10 | `sin-double-equals-tan`, `building-and-its-mast`, `sides-times-cosines`, `one-angle-twice-another`, `folded-strip-of-paper` |
| `spec.trigonometry.harmonic-form` | 2026-12-24 20:10 | `features-of-a-wave`, `wave-from-one-crossing`, `two-speakers-one-wave`, `three-waves-that-cancel`, `tilted-oval` |
| `spec.trigonometry.identities` | 2026-12-24 20:10 | `two-notes-almost-in-tune`, `fourth-powers-that-add`, `removing-the-angle`, `two-ones-that-disappear`, `three-squared-sines` |
| `spec.trigonometry.periodic-models` | 2026-12-24 20:10 | `sine-written-as-cosine`, `three-seats-on-a-wheel`, `three-depths-six-hours`, `power-that-flows-back`, `wheel-on-a-turning-arm` |
| `spec.complex.loci` | 2026-12-24 20:10 | `real-part-of-a-reciprocal`, `argument-of-the-square`, `closer-to-the-center`, `two-points-behind-one-circle`, `staying-inside-the-unit-circle` |
| `spec.complex.roots` | 2026-12-24 20:10 | `turning-a-pentagon-of-roots`, `cube-equal-to-a-conjugate`, `not-one-until-the-twelfth`, `four-reciprocals`, `neighbors-both-roots-of-unity` |
| `spec.differential-equations.modeling` | 2026-12-24 20:10 | `two-sizes-one-growth-rate`, `price-that-settles`, `enzyme-breaking-down-a-drug`, `logistic-upside-down`, `share-of-a-new-strain` |
| `spec.differential-equations.separable` | 2026-12-24 20:10 | `gradient-with-a-corner`, `tangent-cut-in-half`, `ratio-of-two-solutions`, `gradient-from-a-squared-sum`, `mirror-from-a-lamp` |
| `spec.inference.sample-means` | 2026-12-25 00:04 | `pets-in-fifty-homes`, `beating-the-population-mean`, `which-machine-made-them`, `first-value-against-its-own-mean`, `price-after-a-hundred-days` |
| `spec.integration.log-partial-fractions` | 2026-12-25 00:04 | `only-one-logarithm`, `a-log-law-from-areas`, `no-logarithms-at-all`, `splitting-the-sine`, `how-close-an-alternating-sum-gets` |
| `spec.vectors-3d.lines-curves` | 2026-12-25 00:04 | `which-coordinate-planes-are-crossed`, `back-and-forth-on-a-parabola`, `shadow-of-a-hanging-rod`, `a-point-on-every-line`, `three-points-of-a-spiral` |
| `spec.vectors-2d.scalar-product` | 2026-12-25 00:04 | `can-a-be-canceled`, `equal-angles-without-the-angle`, `sum-and-difference-both-whole`, `always-two-values-of-k`, `four-directions-are-too-many` |
| `spec.real-complex.induction` | 2026-12-25 00:04 | `a-step-of-four`, `squares-with-changing-signs`, `all-points-on-one-line`, `odd-powers-share-a-factor`, `cutting-a-square-into-squares` |
| `spec.complex.de-moivre` | 2026-12-25 00:04 | `why-not-a-half`, `how-many-different-powers`, `adding-inverse-tangents`, `walk-that-spirals-in`, `the-cosine-of-one-degree` |
| `spec.differential-equations.related-rates` | 2026-12-25 00:04 | `one-long-step-falls-short`, `from-a-cone-into-a-cylinder`, `best-angle-for-measuring-a-tower`, `walking-toward-a-painting`, `two-ships-on-straight-courses` |
| `spec.inference.confidence-intervals` | 2026-12-25 00:04 | `old-shoes-and-new-shoes`, `margin-as-a-share-of-the-mean`, `keep-sampling-until-it-works`, `ten-intervals-all-correct`, `why-the-middle-is-best` |
| `spec.integration.substitution` | 2026-12-25 00:04 | `does-the-substitution-work`, `integral-of-an-unknown-function`, `a-quarter-circle-in-disguise`, `one-over-x-squared-root`, `an-exponential-that-disappears` |
| `spec.matrices.determinant-inverse` | 2026-12-25 00:04 | `greatest-determinant-from-four-primes`, `powers-plus-inverse-powers`, `two-unknown-matrices`, `powers-of-a-singular-matrix`, `swapping-the-order-inside` |

## Full

None yet.

## Needs the Owner

- All skills: a multi-select part with two or more right options can't sit in the same question as a computed part, because the SymPy check joins the options into one string and marks it wrong. Decide whether to fix `packages/content/src/verify-core.ts`. `spec.vectors-3d.lines-curves.which-coordinate-planes-are-crossed` uses multiple choice instead.
