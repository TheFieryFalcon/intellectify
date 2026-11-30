---
skill: spec.trigonometry.identities
status: draft
terms:
  - term: Pythagorean identity
    definition: sin²x + cos²x = 1, or one of the two forms found from it, 1 + tan²x = sec²x and 1 + cot²x = cosec²x.
  - term: product-to-sum identity
    definition: An identity that writes a product such as 2 sin A cos B as a sum or difference of sines or cosines.
---
## Key ideas

**Pythagorean identities.** The point $(\cos x, \sin x)$ is on the unit circle, so by Pythagoras
$$\sin^2 x + \cos^2 x = 1.$$
Dividing every term by $\cos^2 x$, then by $\sin^2 x$, gives the other two **Pythagorean identities**:
$$1 + \tan^2 x = \sec^2 x, \qquad 1 + \cot^2 x = \operatorname{cosec}^2 x.$$
(They hold wherever both sides are defined.)

**Products as sums and differences.** Add and subtract the compound angle formulas. For example, adding
$\sin(A + B) = \sin A\cos B + \cos A\sin B$ and $\sin(A - B) = \sin A\cos B - \cos A\sin B$ leaves $2\sin A\cos B$. The **product-to-sum identities** are
$$2\sin A\cos B = \sin(A + B) + \sin(A - B),$$
$$2\cos A\cos B = \cos(A - B) + \cos(A + B),$$
$$2\sin A\sin B = \cos(A - B) - \cos(A + B).$$
Putting $A = \dfrac{P + Q}{2}$ and $B = \dfrac{P - Q}{2}$ (so $A + B = P$ and $A - B = Q$) turns sums into products:
$$\sin P + \sin Q = 2\sin\tfrac{P + Q}{2}\cos\tfrac{P - Q}{2}, \qquad \cos P + \cos Q = 2\cos\tfrac{P + Q}{2}\cos\tfrac{P - Q}{2}, \qquad \cos P - \cos Q = -2\sin\tfrac{P + Q}{2}\sin\tfrac{P - Q}{2}.$$

**Multiple angles.** Write $3x = 2x + x$ and expand. With $c = \cos x$ and $s = \sin x$:
$$\cos 3x = \cos 2x\cos x - \sin 2x\sin x = (2c^2 - 1)c - 2s^2c = 2c^3 - c - 2(1 - c^2)c = 4\cos^3 x - 3\cos x.$$
In the same way, $\sin 3x = 3\sin x - 4\sin^3 x$.

**Proving an identity.** An identity is true for every allowed value, so a proof must not assume it. Start from one side (usually the more complicated) and turn it into the other, or turn both sides into the same expression separately. Useful moves:
- rewrite everything in sin and cos;
- combine fractions over a common denominator;
- replace $1$, $\sin^2 x$ or $\cos^2 x$ using a Pythagorean identity;
- factorize (difference of squares, common factors).

## Method

1. **Identity:** work on one side only, one step per line, until it matches the other side. Never move terms across the equals sign.
2. **Equation with mixed functions:** use an identity so that only one function is left (for example $\sec^2 x = 1 + \tan^2 x$ turns $\sec^2 x$ and $\tan x$ into a quadratic in $\tan x$), then solve.
3. **Product of sines and cosines:** use a product-to-sum identity to get single terms you can solve, sketch or simplify.

## Worked examples

### Example 1
Prove that $\dfrac{1 - \cos 2x}{\sin 2x} = \tan x$.

1. Use the double-angle identities on the left side: $\dfrac{1 - (1 - 2\sin^2 x)}{2\sin x\cos x} = \dfrac{2\sin^2 x}{2\sin x\cos x}$.
2. Cancel $2\sin x$: $\dfrac{\sin x}{\cos x} = \tan x$, which is the right side.

### Example 2
Write $2\sin 3x\cos x$ as a sum of sines.

1. Use $2\sin A\cos B = \sin(A + B) + \sin(A - B)$ with $A = 3x$ and $B = x$.
2. $2\sin 3x\cos x = \sin 4x + \sin 2x$.

### Example 3
Solve $2\sec^2 x - 3\tan x - 1 = 0$ for $0 \le x < \pi$.

1. Replace $\sec^2 x$ with $1 + \tan^2 x$: $2 + 2\tan^2 x - 3\tan x - 1 = 0$, so $2\tan^2 x - 3\tan x + 1 = 0$.
2. Factorize: $(2\tan x - 1)(\tan x - 1) = 0$, so $\tan x = \dfrac{1}{2}$ or $\tan x = 1$.
3. $x = \tan^{-1}\dfrac{1}{2}$ (about $0.464$) or $x = \dfrac{\pi}{4}$.

## Watch out
- $\sin^2 x$ means $(\sin x)^2$, not $\sin(x^2)$.
- Don't divide both sides of an equation by $\sin x$ or $\cos x$: you can lose the solutions where it is 0.
- In a proof, cancel only factors, never terms.
