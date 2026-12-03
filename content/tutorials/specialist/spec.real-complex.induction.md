---
skill: spec.real-complex.induction
status: draft
terms:
  - term: proof by induction
    definition: A proof that a statement P(n) holds for every integer n from some starting value on, by proving the first case and proving that each case implies the next.
  - term: initial statement
    definition: The first case of a proof by induction, such as P(1), checked directly.
  - term: inductive step
    definition: The part of a proof by induction that assumes P(k) is true for some k and proves P(k + 1) from it.
---
## Key ideas

**The idea.** Many statements are about every positive integer: "$1 + 2 + \cdots + n = \tfrac{1}{2}n(n + 1)$ for all $n \ge 1$". Checking cases can't cover infinitely many. A **proof by induction** has two parts:
1. **Initial statement:** prove $P(1)$ directly.
2. **Inductive step:** assume $P(k)$ is true for some integer $k \ge 1$, and prove $P(k + 1)$ from it.

Then $P(1)$ is true; the inductive step with $k = 1$ gives $P(2)$; with $k = 2$ it gives $P(3)$; and so on, reaching every $n$, like a row of dominoes where the first falls and each knocks over the next. Both parts are needed: a true step with no true start proves nothing.

If the statement starts at another value $n_0$ (for example "for $n \ge 4$"), the initial statement is $P(n_0)$ and the step uses $k \ge n_0$.

**Writing it up.**
- Define $P(n)$ in words or as an equation.
- Show the initial statement holds, working out both sides.
- Write "Assume $P(k)$ is true for some integer $k \ge 1$", and write out what that says.
- Write out the target $P(k + 1)$, then prove it, using the assumption at a clearly marked point.
- Conclude: "By induction, $P(n)$ is true for every integer $n \ge 1$."

**Sums.** The sum to $k + 1$ terms is the sum to $k$ terms plus the next term. Replace the first part using $P(k)$, then simplify to the right side of $P(k + 1)$. Factorizing early (pulling out a common factor such as $k + 1$) saves expanding.

**Divisibility.** "$m$ divides $f(n)$" means $f(k) = m\cdot a$ for some integer $a$. Write $f(k + 1)$ in terms of $f(k)$, substitute $ma$, and show what is left is a multiple of $m$. For powers, use $b^{k+1} = b \cdot b^k$.

## Method

1. Check the initial statement.
2. Assume $P(k)$; write $P(k + 1)$ as the goal.
3. Rewrite the $k + 1$ expression so that the $P(k)$ expression appears in it; substitute.
4. Simplify to the goal, then conclude.

## Worked examples

### Example 1
Prove that $2 + 4 + 6 + \cdots + 2n = n(n + 1)$ for every integer $n \ge 1$.

1. **Initial statement.** $n = 1$: the left side is 2 and the right side is $1 \times 2 = 2$. True.
2. **Assume** $2 + 4 + \cdots + 2k = k(k + 1)$ for some $k \ge 1$. **Goal:** $2 + 4 + \cdots + 2k + 2(k + 1) = (k + 1)(k + 2)$.
3. The left side of the goal is $k(k + 1) + 2(k + 1)$ by the assumption, which is $(k + 1)(k + 2)$.
4. So $P(k + 1)$ is true. By induction, the result holds for every $n \ge 1$.

### Example 2
Prove that $5^n - 1$ is divisible by 4 for every integer $n \ge 1$.

1. **Initial statement.** $5^1 - 1 = 4$, divisible by 4.
2. **Assume** $5^k - 1 = 4a$ for some integer $a$, so $5^k = 4a + 1$.
3. Then $5^{k+1} - 1 = 5 \cdot 5^k - 1 = 5(4a + 1) - 1 = 20a + 4 = 4(5a + 1)$, a multiple of 4.
4. By induction, $4 \mid 5^n - 1$ for every $n \ge 1$.

## Watch out
- Don't assume $P(k + 1)$ and work backwards to something true.
- State the assumption as "for some $k$", not "for all $k$": that would assume what you're proving.
- Always check the initial statement; without it the proof fails.
