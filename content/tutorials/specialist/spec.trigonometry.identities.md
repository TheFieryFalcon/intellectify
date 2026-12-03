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

**Identities and equations.** An identity is true for every value of $x$ where both sides are defined, like $\tan x = \dfrac{\sin x}{\cos x}$. An equation, like $\sin x = \dfrac{1}{2}$, is true only for some values, which you solve for. Identities are tools: they let you rewrite an expression in a more useful form.

**The Pythagorean identity.** The point $(\cos x, \sin x)$ is on the unit circle, which has radius 1. Its distance from the origin is 1, so by Pythagoras
$$\sin^2 x + \cos^2 x = 1.$$
Here $\sin^2 x$ means $(\sin x)^2$.

**Two more forms.** Divide every term of $\sin^2 x + \cos^2 x = 1$ by $\cos^2 x$:
$$\frac{\sin^2 x}{\cos^2 x} + \frac{\cos^2 x}{\cos^2 x} = \frac{1}{\cos^2 x},$$
that is,
$$\tan^2 x + 1 = \sec^2 x.$$
Dividing by $\sin^2 x$ instead gives $1 + \cot^2 x = \operatorname{cosec}^2 x$. These three are the **Pythagorean identities**. The last two hold wherever both sides are defined (not where you divided by 0).

They are most useful rearranged. For example $\sin^2 x = 1 - \cos^2 x$ swaps a sine for a cosine, and $\sec^2 x - 1 = \tan^2 x$ swaps a secant for a tangent.

**Products as sums.** Write the two compound angle formulas for sine one under the other:
$$\sin(A + B) = \sin A\cos B + \cos A\sin B$$
$$\sin(A - B) = \sin A\cos B - \cos A\sin B$$
Add them. The $\cos A\sin B$ terms cancel, leaving
$$\sin(A + B) + \sin(A - B) = 2\sin A\cos B.$$
So a product of a sine and a cosine can be written as a sum of two sines. Adding or subtracting the two cosine formulas in the same way gives the other two. These are the **product-to-sum identities**:
$$2\sin A\cos B = \sin(A + B) + \sin(A - B)$$
$$2\cos A\cos B = \cos(A - B) + \cos(A + B)$$
$$2\sin A\sin B = \cos(A - B) - \cos(A + B)$$
You don't need to memorize them if you can rebuild them like this in a few lines.

**Sums as products.** Now run the same identities backward. Put $P = A + B$ and $Q = A - B$. Then $A = \dfrac{P + Q}{2}$ and $B = \dfrac{P - Q}{2}$, and the first identity becomes
$$\sin P + \sin Q = 2\sin\frac{P + Q}{2}\cos\frac{P - Q}{2}.$$
The same swap in the other two gives
$$\cos P + \cos Q = 2\cos\frac{P + Q}{2}\cos\frac{P - Q}{2}$$
$$\cos P - \cos Q = -2\sin\frac{P + Q}{2}\sin\frac{P - Q}{2}$$
These turn a sum, which is hard to solve, into a product, which can be set equal to 0 one factor at a time.

**Multiple angles.** To write $\cos 3x$ in terms of $\cos x$, split $3x = 2x + x$ and expand:
$$\cos 3x = \cos 2x\cos x - \sin 2x\sin x.$$
Now replace $\cos 2x$ with $2\cos^2 x - 1$, $\sin 2x$ with $2\sin x\cos x$, and $\sin^2 x$ with $1 - \cos^2 x$:
$$\begin{aligned}\cos 3x &= (2\cos^2 x - 1)\cos x - 2\sin^2 x\cos x \\ &= 2\cos^3 x - \cos x - 2(1 - \cos^2 x)\cos x \\ &= 4\cos^3 x - 3\cos x.\end{aligned}$$
In the same way, $\sin 3x = 3\sin x - 4\sin^3 x$.

**Proving an identity.** You are showing that two expressions are always equal, so you can't start by assuming they are. Start from one side, usually the more complicated one, and change it step by step until it becomes the other side. If neither side is easy to turn into the other, simplify each side separately until both reach the same expression. Useful moves:
- rewrite everything in terms of sin and cos;
- combine fractions over a common denominator;
- replace $1$, $\sin^2 x$ or $\cos^2 x$ using a Pythagorean identity;
- factorize, for example by a difference of squares or a common factor.

## Method

1. **Proving an identity:** work on one side only, one step per line, until it matches the other side. Never move terms across the equals sign.
2. **Solving an equation with mixed functions:** use an identity so that only one function is left, then solve. For example $\sec^2 x = 1 + \tan^2 x$ turns an equation in $\sec^2 x$ and $\tan x$ into a quadratic in $\tan x$.
3. **A product of sines and cosines:** use a product-to-sum identity to get single terms you can solve, sketch or simplify.

## Worked examples

### Example 1
Prove that $\dfrac{1 - \cos 2x}{\sin 2x} = \tan x$.

1. The left side is more complicated, so start there. The $1$ suggests the form $\cos 2x = 1 - 2\sin^2 x$, which will cancel it.
2. $\dfrac{1 - \cos 2x}{\sin 2x} = \dfrac{1 - (1 - 2\sin^2 x)}{2\sin x\cos x} = \dfrac{2\sin^2 x}{2\sin x\cos x}$.
3. Cancel the common factor $2\sin x$: $\dfrac{\sin x}{\cos x} = \tan x$, which is the right side.

### Example 2
Write $2\sin 3x\cos x$ as a sum of sines.

1. This matches $2\sin A\cos B = \sin(A + B) + \sin(A - B)$ with $A = 3x$ and $B = x$.
2. So $2\sin 3x\cos x = \sin 4x + \sin 2x$.

### Example 3
Solve $2\sec^2 x - 3\tan x - 1 = 0$ for $0 \le x < \pi$.

1. There are two functions, $\sec x$ and $\tan x$. Replace $\sec^2 x$ with $1 + \tan^2 x$ so that only $\tan x$ is left: $2 + 2\tan^2 x - 3\tan x - 1 = 0$.
2. Simplify: $2\tan^2 x - 3\tan x + 1 = 0$, a quadratic in $\tan x$.
3. Factorize: $(2\tan x - 1)(\tan x - 1) = 0$, so $\tan x = \dfrac{1}{2}$ or $\tan x = 1$.
4. Both values are positive, so each gives one angle in $0 \le x < \pi$: $x = \tan^{-1}\dfrac{1}{2} \approx 0.464$ or $x = \dfrac{\pi}{4}$.

## Watch out
- $\sin^2 x$ means $(\sin x)^2$, not $\sin(x^2)$.
- Don't divide both sides of an equation by $\sin x$ or $\cos x$: you can lose the solutions where it is 0.
- In a proof, cancel only factors, never terms.
