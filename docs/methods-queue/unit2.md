# Methods Unit 2: Writing Queue

Rules: `docs/methods-queue/README.md`.

Claim: 2026-12-22 06:22 UTC

Status is `todo`, `tutorial` (tutorial pushed), `written` (questions pushed, CI green) or `skipped` (see Needs the Owner).

| Skill | Questions (min) | Status |
|---|---|---|
| `meth.exponentials.index-laws` | 15 | written |
| `meth.exponentials.exponential-graphs` | 15 | written |
| `meth.exponentials.exponential-equations` | 15 | written |
| `meth.exponentials.exponential-models` | 15 | written |
| `meth.sequences.arithmetic` | 15 | written |
| `meth.sequences.arithmetic-series` | 15 | written |
| `meth.sequences.geometric` | 15 | written |
| `meth.sequences.geometric-series` | 15 | written |
| `meth.sequences.growth` | 15 | written |
| `meth.differentiation.rates-of-change` | 15 | written |
| `meth.differentiation.first-principles` | 25 | written |
| `meth.differentiation.derivative-meaning` | 15 | written |
| `meth.differentiation.polynomial-derivatives` | 25 | written |
| `meth.differentiation.tangents` | 15 | written |
| `meth.differentiation.motion` | 15 | written |
| `meth.differentiation.curve-sketching` | 40 | written |
| `meth.differentiation.optimization` | 25 | written |
| `meth.differentiation.antiderivatives` | 10 | written |

Then, once every skill above is written or skipped:

| Quiz or Challenge | Status |
|---|---|
| Exponential functions: section quiz | written |
| Exponential functions: Section Challenge | written |
| Arithmetic and geometric sequences and series: section quiz | written |
| Arithmetic and geometric sequences and series: Section Challenge | written |
| Introduction to differential calculus: section quiz | written |
| Introduction to differential calculus: Section Challenge | todo |
| Unit 2 quiz | todo |

## Needs the Owner

- `meth.exponentials.exponential-equations`: equations whose indices give a quadratic, such as 2^(x²) = 16 × 8^x, are left out as borderline. Decide whether they are in scope.
- `meth.sequences.geometric-series`: the sum of an infinite geometric series is left out, because 2.2.8 names only the sum of the first n terms. Decide whether to add it.
- `meth.sequences.growth` (`a-deposit-every-year`, `equal-loan-repayments`, `deposits-that-grow-too`, `halfway-through-a-loan`): regular deposits and loan repayments are done with geometric series. Decide whether these are in scope for Methods.
- `meth.differentiation.curve-sketching`: horizontal points of inflection are defined here as the third kind of stationary point, although concavity and points of inflection are Unit 3. Decide whether to keep them in Unit 2.
- Checks: when the content build fails, the SymPy step stops before checking any answers, and the next push checks only the files changed in that push. So a question file from a failed run is never checked if a later push fixes a different file, and CI still turns green. This happened to `polynomial-derivatives` and `motion`, which were edited again to make CI check them. Other lanes may have the same gap. Should CI check every file changed since the last green run?
