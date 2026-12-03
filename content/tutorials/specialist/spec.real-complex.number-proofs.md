---
skill: spec.real-complex.number-proofs
status: draft
terms:
  - term: divides
    definition: For integers a ≠ 0 and b, a divides b, written a | b, if b = ka for some integer k. Then b is divisible by a and a is a factor of b.
  - term: prime number
    definition: An integer greater than 1 whose only positive factors are 1 and itself.
  - term: rational number
    definition: A number that can be written as a fraction p/q with p and q integers and q ≠ 0. The set of rationals is written ℚ.
  - term: irrational number
    definition: A real number that is not rational, such as √2 or π.
---
## Key ideas

Proofs about numbers use the methods of proof by contradiction, contrapositive and direct proof from the geometry and logic tutorials. What changes is the toolkit: write each property as an equation in integers, then do algebra.

| Property | Write it as |
|---|---|
| $n$ is even / odd | $n = 2k$ / $n = 2k + 1$ |
| $a$ **divides** $b$, $a \mid b$ | $b = ka$ |
| remainder $r$ on division by $m$ | $n = mk + r$, $0 \le r < m$ |
| $x$ is a **rational number** | $x = \dfrac{p}{q}$, $p, q$ integers, $q \ne 0$ |

Here $k$, $p$ and $q$ are integers. Use a new letter for each number: if $a$ and $b$ are both even, write $a = 2j$ and $b = 2k$, not both $2k$.

**Divisibility.** Sums and multiples keep a factor: if $a \mid b$ and $a \mid c$, then $b + c = ka + la = (k + l)a$, so $a \mid b + c$, and likewise $a \mid mb$ for any integer $m$. A **prime number** has no positive factors except 1 and itself.

**Cases by remainder.** Every integer leaves one of the remainders $0, 1, \ldots, m - 1$ on division by $m$, so checking each remainder covers every integer. For example, squares leave remainder 0 or 1 on division by 4: $(2k)^2 = 4k^2$ and $(2k + 1)^2 = 4(k^2 + k) + 1$.

**Consecutive integers.** Among any $m$ consecutive integers, one is divisible by $m$ (their remainders on division by $m$ are all different). So a product of two consecutive integers is even, and a product of three is divisible by both 2 and 3.

**Rational numbers.** Sums, differences, products and quotients (by nonzero numbers) of rationals are rational: $\dfrac{a}{b} + \dfrac{c}{d} = \dfrac{ad + bc}{bd}$, a ratio of integers with $bd \ne 0$. An **irrational number** is a real number that is not rational. To prove something is irrational, assume it is rational and reach a contradiction.

## Method

1. Translate each hypothesis into an equation with integer unknowns.
2. Do the algebra, aiming for the form the conclusion needs (for example, $2 \times$ an integer, or $\dfrac{\text{integer}}{\text{nonzero integer}}$).
3. If no direct route appears, split into cases by remainder, or assume the opposite.
4. Finish with a sentence that states what has been proved.

## Worked examples

### Example 1
Prove that the product of any two odd integers is odd.

1. Let the odd integers be $a = 2j + 1$ and $b = 2k + 1$, with $j$ and $k$ integers.
2. $ab = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$.
3. $2jk + j + k$ is an integer, so $ab$ has the form $2m + 1$: it is odd.

### Example 2
Prove that $n^2 + n + 1$ is odd for every integer $n$.

1. $n^2 + n = n(n + 1)$ is a product of two consecutive integers, so one of them is even and $n(n + 1) = 2m$ for an integer $m$.
2. So $n^2 + n + 1 = 2m + 1$, which is odd.

## Watch out
- Checking examples isn't a proof of a "for all" claim.
- Give each number its own letter: two odd numbers are $2j + 1$ and $2k + 1$.
- Say why the bracket is an integer when you conclude.
