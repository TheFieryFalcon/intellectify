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

**Why examples aren't enough.** A claim such as "the product of two odd numbers is odd" is about every odd number. Checking $3 \times 5 = 15$ and $7 \times 9 = 63$ makes it believable, but there are infinitely many odd numbers, and you can't check them all. A proof has to work for every case at once. The trick is to describe a general odd number with a letter, and then use algebra.

The methods are the ones from the proof-methods tutorial: direct proof, the contrapositive, and proof by contradiction. What is new here is the toolkit for numbers.

**Turning words into equations.** Every property below can be written as an equation with integer unknowns. Here $k$, $p$ and $q$ stand for integers.

| Property | Write it as |
|---|---|
| $n$ is even | $n = 2k$ |
| $n$ is odd | $n = 2k + 1$ |
| $a$ **divides** $b$, written $a \mid b$ | $b = ka$ |
| $n$ leaves remainder $r$ on division by $m$ | $n = mk + r$, with $0 \le r < m$ |
| $x$ is a **rational number** | $x = \dfrac{p}{q}$, with $q \ne 0$ |

For example, $3 \mid 12$ because $12 = 4 \times 3$, and 17 leaves remainder 2 on division by 5 because $17 = 5 \times 3 + 2$.

**Give each number its own letter.** If $a$ and $b$ are both even, write $a = 2j$ and $b = 2k$. Writing both as $2k$ would secretly say $a = b$.

**Reaching the conclusion.** Work the algebra until the expression has the form the conclusion needs, and say why the bracket is an integer. For example, to show a number is even, get it into the form $2 \times (\text{an integer})$.

**Divisibility.** Sums and multiples keep a common factor. If $a \mid b$ and $a \mid c$, then $b = ka$ and $c = la$ for integers $k$ and $l$. So $b + c = ka + la = (k + l)a$, and $a \mid b + c$. In the same way $a \mid mb$ for any integer $m$. A **prime number** is an integer greater than 1 whose only positive factors are 1 and itself, such as 2, 3, 5, 7, 11.

**Splitting into cases by remainder.** On division by $m$, every integer leaves one of the remainders $0, 1, \ldots, m - 1$. So if you prove a result for each remainder, you have proved it for every integer. For example, here is why every square leaves remainder 0 or 1 on division by 4. Every integer is even or odd:
- if $n = 2k$, then $n^2 = 4k^2$, which leaves remainder 0;
- if $n = 2k + 1$, then $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$, which leaves remainder 1.

**Consecutive integers.** Among any $m$ consecutive integers, exactly one is divisible by $m$. Each step from one integer to the next adds 1 to the remainder, going back to 0 after $m - 1$. So $m$ consecutive integers take each of the $m$ remainders $0, 1, \ldots, m - 1$ exactly once, and exactly one of them has remainder 0. For example, 7, 8, 9 leave remainders 1, 2, 0 on division by 3. So the product of two consecutive integers is always even, and the product of three consecutive integers is divisible by both 2 and 3.

**Rational numbers.** A **rational number** is one that can be written as $\dfrac{p}{q}$ with $p$ and $q$ integers and $q \ne 0$. Adding, subtracting, multiplying or dividing (by a nonzero number) two rationals gives a rational. For example, $\dfrac{a}{b} + \dfrac{c}{d} = \dfrac{ad + bc}{bd}$, and the top and bottom are integers with $bd \ne 0$. An **irrational number** is a real number that is not rational, such as $\sqrt{2}$ or $\pi$. To prove a number is irrational, assume it is rational and reach a contradiction (see the next tutorial).

## Method

1. Translate each hypothesis into an equation with integer unknowns, one letter per number.
2. Do the algebra, aiming for the form the conclusion needs (for example $2 \times$ an integer, or $\dfrac{\text{integer}}{\text{nonzero integer}}$).
3. If no direct route appears, split into cases by remainder, or assume the opposite.
4. Finish with a sentence that states what has been proved.

## Worked examples

### Example 1
Prove that the product of any two odd integers is odd.

1. Let the odd integers be $a = 2j + 1$ and $b = 2k + 1$, where $j$ and $k$ are integers.
2. Multiply: $ab = (2j + 1)(2k + 1) = 4jk + 2j + 2k + 1$.
3. Take out a factor 2 from the first three terms: $ab = 2(2jk + j + k) + 1$.
4. $2jk + j + k$ is an integer, because it is made by multiplying and adding integers. So $ab$ is 2 times an integer plus 1, which means $ab$ is odd.

### Example 2
Prove that $n^2 + n + 1$ is odd for every integer $n$.

1. Factorize the first two terms: $n^2 + n = n(n + 1)$.
2. $n$ and $n + 1$ are consecutive integers, so one of them is even. So their product is even: $n(n + 1) = 2m$ for some integer $m$.
3. Then $n^2 + n + 1 = 2m + 1$, which is odd. This holds for every integer $n$.

## Watch out
- Checking examples isn't a proof of a "for all" claim.
- Give each number its own letter: two odd numbers are $2j + 1$ and $2k + 1$.
- Say why the bracket is an integer when you conclude.
