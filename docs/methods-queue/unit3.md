# Methods Unit 3: Writing Queue

Rules: `docs/methods-queue/README.md`.

Claim: 2026-12-22 09:34 UTC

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
| `meth.integrals.kinematics` | 25 | todo |
| `meth.discrete.random-variables` | 15 | todo |
| `meth.discrete.expectation` | 25 | todo |
| `meth.discrete.linear-changes` | 15 | todo |
| `meth.discrete.bernoulli` | 10 | todo |
| `meth.discrete.binomial` | 40 | todo |
| `meth.discrete.binomial-problems` | 25 | todo |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Further differentiation and applications: section quiz | todo |
| Further differentiation and applications: Section Challenge | todo |
| Integrals: section quiz | todo |
| Integrals: Section Challenge | todo |
| Discrete random variables: section quiz | todo |
| Discrete random variables: Section Challenge | todo |
| Unit 3 quiz | todo |

## Needs the Owner

- `meth.further-differentiation.chain-rule`: the tutorial derives the derivative of √x, and `fractional-power-rule` proves the power rule for fractional indices. Unit 2 only covers positive integer indices. Keep both here, or leave roots to `combined-rules`?
- Checks: a tutorial link to a tutorial that isn't written yet breaks the web build (Cloudflare's Workers Builds), but `checks` passes because it skips the web build for content. Three such links in this lane's tutorials were removed. Should the content build reject dead tutorial links? Until then, link only to tutorials that exist.
- Cloudflare: Workers Builds failed on this branch for a while after that fix (for example 413a08c), but passes again on 7533d62.
- `meth.integrals.exp-trig-integrals` (`cube-of-sine`, `square-of-sine`, `one-over-one-plus-sine`, `x-times-a-shifted-root`, `fourth-power-of-cosine`): Tier 4 and 5 integrals found by recognizing a derivative, without substitution. Specialist teaches the same integrals with substitution and identities. Decide whether to keep them.
- `meth.further-differentiation.second-derivative` (`exponentials-that-fit`, `functions-equal-to-minus-second-derivative`), `meth.integrals.initial-conditions` (`functions-that-swap`) and `meth.integrals.fundamental-theorem` (`integral-equation-growth`): each finds functions from an equation that links a function to its derivatives, with any fact needed given in the question. Differential equations are a Specialist topic. Decide whether to keep them.
- `meth.integrals.fundamental-theorem` (`function-in-the-top-limit`, `stretching-window`): differentiate an integral whose limit is a function of x, with the chain rule. The syllabus names only a limit of x. Decide whether to keep them.
- Checker: an answer with a unit and a negative power of e, such as 40 + 60e⁻² L, is marked wrong. `splitUnit` (`packages/checker/src/units.ts`) rewrites e^{-2} as if it were part of a unit. `meth.integrals.total-change` (`slowing-leak`) asks for a number of liters with no unit to avoid it. Fix the checker?
- CI: the Chemistry and Physics commit 2814b47 broke two tests (`content.test.ts` expects only Specialist and Methods, `share-preview.test.ts` wants `/chemistry` in `wrangler.jsonc`) and the web build. Workers Builds has failed on every commit since. `checks` passes on content commits only because it skips those steps.
