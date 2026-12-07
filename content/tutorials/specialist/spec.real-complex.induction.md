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

**The problem.** Some statements are about every positive integer. For example:
$$1 + 2 + 3 + \cdots + n = \frac{n(n + 1)}{2} \quad\text{for every } n \ge 1.$$
You can check $n = 1$ (both sides are 1), $n = 2$ (both are 3) and $n = 3$ (both are 6), but there are infinitely many cases, so checking can never finish. We write $P(n)$ for the statement about the number $n$, so $P(3)$ is "$1 + 2 + 3 = \dfrac{3 \times 4}{2}$".

**The idea of induction.** Picture an endless row of dominoes. To be sure they all fall, you need two facts:
1. the first domino falls;
2. whenever one domino falls, it knocks over the next one.

Then the first falls, so the second falls, so the third falls, and so on forever. A **proof by induction** works the same way, in two parts.
1. **Initial statement:** prove $P(1)$ directly, by working out both sides.
2. **Inductive step:** assume that $P(k)$ is true for some integer $k \ge 1$, and use that to prove $P(k + 1)$.

Together they give $P(1)$; then the step with $k = 1$ gives $P(2)$; the step with $k = 2$ gives $P(3)$; and so on, reaching every $n$.

**Both parts are needed.** A step with no start proves nothing. For example, "$n + 1 = n$" can't be true, yet if it were true for some $k$, adding 1 to both sides would make it true for $k + 1$. The step works, but there is no first domino.

**Other starting values.** If a statement starts at another value, such as "for every $n \ge 4$", then the initial statement is $P(4)$ and the step assumes $P(k)$ for some $k \ge 4$.

**The assumption is not cheating.** In the inductive step you assume $P(k)$ for one value of $k$, not for every $k$. You are only proving the link "if this domino falls, the next one does", which is a statement you are allowed to set up by assuming the first half.

**Writing it up.** A clear induction proof has these parts, in order:
- define $P(n)$;
- show the initial statement holds, working out both sides;
- write "Assume $P(k)$ is true for some integer $k \ge 1$", and write out what that says;
- write out the goal, $P(k + 1)$, by replacing $n$ with $k + 1$;
- prove the goal, using the assumption at a clearly marked point;
- conclude: "By induction, $P(n)$ is true for every integer $n \ge 1$."

**Proving a sum formula.** The sum of the first $k + 1$ terms is the sum of the first $k$ terms plus the next term. The assumption $P(k)$ tells you what the first part equals, so substitute it, then simplify to the right side of $P(k + 1)$. Look for a common factor such as $(k + 1)$ and take it out early, rather than expanding everything.

**Proving divisibility.** "4 divides $f(n)$" means $f(n) = 4a$ for some integer $a$. In the inductive step, assume $f(k) = 4a$. Then rewrite $f(k + 1)$ so that $f(k)$ appears in it, substitute $4a$, and show what is left is also 4 times an integer. With powers, the key move is $b^{k+1} = b \times b^k$.

## Method

1. Check the initial statement.
2. Assume $P(k)$, and write $P(k + 1)$ as the goal.
3. Rewrite the $k + 1$ expression so that the $P(k)$ expression appears in it, and substitute.
4. Simplify to the goal, then conclude.

## Worked examples

### Example 1
Prove that $2 + 4 + 6 + \cdots + 2n = n(n + 1)$ for every integer $n \ge 1$.

1. **Initial statement.** For $n = 1$, the left side is just the first term, 2, and the right side is $1 \times 2 = 2$. They are equal, so $P(1)$ is true.
2. **Assumption.** Assume $2 + 4 + \cdots + 2k = k(k + 1)$ for some integer $k \ge 1$.
3. **Goal.** Replacing $n$ with $k + 1$: $2 + 4 + \cdots + 2k + 2(k + 1) = (k + 1)(k + 2)$.
4. The left side of the goal is the sum to $2k$, plus the next term $2(k + 1)$. By the assumption, the sum to $2k$ is $k(k + 1)$, so the left side is $k(k + 1) + 2(k + 1)$.
5. Take out the common factor $(k + 1)$: $(k + 1)(k + 2)$. This is the right side of the goal, so $P(k + 1)$ is true.
6. By induction, $2 + 4 + \cdots + 2n = n(n + 1)$ for every integer $n \ge 1$.

### Example 2
Prove that $5^n - 1$ is divisible by 4 for every integer $n \ge 1$.

1. **Initial statement.** $5^1 - 1 = 4 = 4 \times 1$, which is divisible by 4.
2. **Assumption.** Assume $5^k - 1 = 4a$ for some integer $a$, for some integer $k \ge 1$. Rearranged, $5^k = 4a + 1$.
3. **Goal.** $5^{k+1} - 1$ is divisible by 4.
4. Use $5^{k+1} = 5 \times 5^k$ and substitute the assumption: $5^{k+1} - 1 = 5(4a + 1) - 1 = 20a + 4 = 4(5a + 1)$.
5. $5a + 1$ is an integer, so $5^{k+1} - 1$ is divisible by 4.
6. By induction, $5^n - 1$ is divisible by 4 for every integer $n \ge 1$.

## Watch out
- Don't assume $P(k + 1)$ and work backward to something true.
- State the assumption as "for some $k$", not "for all $k$": that would assume what you're proving.
- Always check the initial statement; without it the proof fails.
