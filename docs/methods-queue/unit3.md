# Methods Unit 3: Writing Queue

Rules: `docs/methods-queue/README.md`.

Claim: 2026-12-22 10:42 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `meth.further-differentiation.exponential-derivatives` | 15 | written |
| `meth.further-differentiation.trig-derivatives` | 15 | written |
| `meth.further-differentiation.product-quotient` | 25 | written |
| `meth.further-differentiation.chain-rule` | 25 | written |
| `meth.further-differentiation.combined-rules` | 40 | written |
| `meth.further-differentiation.increments` | 10 | written |
| `meth.further-differentiation.second-derivative` | 15 | written |
| `meth.further-differentiation.concavity` | 25 | written |
| `meth.further-differentiation.optimization` | 40 | written |
| `meth.integrals.antidifferentiation` | 25 | written |
| `meth.integrals.exp-trig-integrals` | 25 | written |
| `meth.integrals.initial-conditions` | 15 | written |
| `meth.integrals.area-sums` | 15 | written |
| `meth.integrals.definite-integrals` | 15 | written |
| `meth.integrals.fundamental-theorem` | 40 | written |
| `meth.integrals.total-change` | 15 | written |
| `meth.integrals.areas` | 40 | written |
| `meth.integrals.kinematics` | 25 | written |
| `meth.discrete.random-variables` | 15 | written |
| `meth.discrete.expectation` | 25 | written |
| `meth.discrete.linear-changes` | 15 | written |
| `meth.discrete.bernoulli` | 10 | written |
| `meth.discrete.binomial` | 40 | written |
| `meth.discrete.binomial-problems` | 25 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Further differentiation and applications: section quiz | written |
| Further differentiation and applications: Section Challenge | written |
| Integrals: section quiz | written |
| Integrals: Section Challenge | written |
| Discrete random variables: section quiz | written |
| Discrete random variables: Section Challenge | written |
| Unit 3 quiz | todo |

## Needs the Owner

- Integrals Section Challenge (`area-that-counts-doublings`, `ripples-that-die-away`): the first differentiates an integral whose limit is 2x, and the second lets a geometric total get closer to a limit. The same decisions as for `stretching-window` above and `meth.sequences.geometric-series` in Unit 2 cover them.
- Integrals Section Challenge (`needle-on-the-floorboards`): uses a probability as a fraction of an area, which the question explains. Decide whether to keep it before Unit 4's continuous random variables.
- Discrete Section Challenge (`many-chances-each-one-small`): finds the limit of binomial probabilities when p is small, with the limit needed given in the question. The syllabus doesn't name it. Decide whether to keep it.
- `meth.further-differentiation.chain-rule`: the tutorial derives the derivative of √x, and `fractional-power-rule` proves the power rule for fractional indices. Unit 2 only covers positive integer indices. Keep both here, or leave roots to `combined-rules`?
- Checks: a tutorial link to a tutorial that isn't written yet breaks the web build (Cloudflare's Workers Builds), but `checks` passes because it skips the web build for content. Three such links in this lane's tutorials were removed. Should the content build reject dead tutorial links? Until then, link only to tutorials that exist.
- Cloudflare: Workers Builds failed on this branch for a while after that fix (for example 413a08c), but passes again on 7533d62.
- `meth.integrals.exp-trig-integrals` (`cube-of-sine`, `square-of-sine`, `one-over-one-plus-sine`, `x-times-a-shifted-root`, `fourth-power-of-cosine`): Tier 4 and 5 integrals found by recognizing a derivative, without substitution. Specialist teaches the same integrals with substitution and identities. Decide whether to keep them.
- `meth.further-differentiation.second-derivative` (`exponentials-that-fit`, `functions-equal-to-minus-second-derivative`), `meth.integrals.initial-conditions` (`functions-that-swap`) and `meth.integrals.fundamental-theorem` (`integral-equation-growth`): each finds functions from an equation that links a function to its derivatives, with any fact needed given in the question. Differential equations are a Specialist topic. Decide whether to keep them.
- `meth.integrals.fundamental-theorem` (`function-in-the-top-limit`, `stretching-window`): differentiate an integral whose limit is a function of x, with the chain rule. The syllabus names only a limit of x. Decide whether to keep them.
- `meth.integrals.total-change` (`slowing-leak`) asks for a number of liters with no unit, because the checker used to misread e⁻² before a unit. The checker is fixed now (2814b47), so the unit could be asked for again.
- `meth.integrals.kinematics` (`slowed-by-water`) and the further differentiation Challenge (`bending-away-from-the-axis`): each starts from an equation that links a function to its derivatives (a = −kv, y″ = (1 + x²)y) and never solves it. The same decision as for differential equations above covers them.
- `meth.discrete.binomial` (tutorial) and `meth.discrete.bernoulli` (`when-variances-add`): say that the variances of independent variables add, to explain np(1 − p). The syllabus gives only the result. Decide whether to keep the reason.
- `meth.discrete.binomial-problems` (`p-that-fits-best`, `how-many-were-there`): find the p or n that makes a result most likely. The idea isn't named in the syllabus, but each question explains it. Decide whether to keep them.
- `meth.discrete.binomial` (`count-the-failures`) reads probabilities from a table to 4 decimal places, so its answers have a small tolerance.
