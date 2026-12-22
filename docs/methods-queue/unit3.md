# Methods Unit 3: Writing Queue

Rules: `docs/methods-queue/README.md`.

Claim: 2026-12-22 06:36 UTC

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
| `meth.integrals.fundamental-theorem` | 40 | todo |
| `meth.integrals.total-change` | 15 | todo |
| `meth.integrals.areas` | 40 | todo |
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
- Cloudflare: Workers Builds still fails on this branch after that fix (for example 413a08c), although `pnpm build` passes on the same commit. The reason is only in the Cloudflare dashboard log.
