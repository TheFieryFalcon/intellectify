# Methods Year 12: Review Log

Rules: `docs/methods-queue/README.md`.

Claim: 2026-12-23 01:40 UTC

| Skill, quiz or Challenge | Reviewed (UTC) | Questions checked | Fixes made |
|---|---|---|---|
| `meth.further-differentiation.exponential-derivatives` | 2026-12-22 03:39 | 16 and the tutorial | 0 |
| `meth.further-differentiation.trig-derivatives` | 2026-12-22 03:40 | 16 and the tutorial | 2: `derivative-from-a-chord` claimed every x but proved only acute x and h > 0; `squeezing-sine` gave away its method and rated an easy last part 1750, so its proof is now unguided (1720) and the last part is 1500 |
| `meth.further-differentiation.product-quotient` | 2026-12-23 00:43 | 25 and the tutorial | 0 |
| `meth.further-differentiation.chain-rule` | 2026-12-23 00:43 | 26 and the tutorial | 0 |
| `meth.further-differentiation.combined-rules` | 2026-12-23 00:43 | 41 and the tutorial | 2: `spring-with-friction` said the weight was let go, but its model has it already moving at t = 0, so it is now pushed upward (its answers weren't wrong); the solution of `touching-the-envelope` didn't show that the meeting point is the nearest one, as part (b) asks |

## Needs the Owner

- `meth.further-differentiation.exponential-derivatives` (`base-that-touches-a-line`, 1700): the tutorial teaches writing a as e^k, so this may be Tier 4 (about 1650). Lowering it would leave 2 questions at Tier 5, and 3 is the minimum. Decide whether the rating stands.
- The Cloudflare "Workers Builds: intellectify" check fails on this branch, including on commits that change no content. The `checks` run is green. Decide whether branch builds should run at all.
- `meth.further-differentiation.chain-rule` (`growing-shape`): this is a related rates question, which has its own Specialist skill. Decide whether related rates belongs in Methods.
- `meth.further-differentiation.chain-rule` (`partners-with-swapped-derivatives`, 1740) and `meth.further-differentiation.second-derivative` (`functions-equal-to-minus-second-derivative`, 1780): both prove that only sin x and cos x fit, with the same idea (a sum of two squares is constant, so it is always 0). Decide whether to keep both.
- `meth.further-differentiation.combined-rules` (`sine-above-its-chord`) and the further differentiation Challenge (`polygons-around-a-circle`): both prove that (sin x)/x is decreasing on the way to different results. Decide whether the overlap is fine for a Challenge.
- The 3 skills logged on 2026-12-23 were solved from the stems for every variant, with the proofs in outline, before the solutions were opened, in a few minutes by the clock. In `quotient-from-values`, `percentage-rates-combine` and `order-does-not-matter`, some variants were first misread and were worked out again only after their keys were seen. The scratch files kept final answers and key steps, not full working. Decide whether that is enough, as for the same question in `review-y11.md`.
