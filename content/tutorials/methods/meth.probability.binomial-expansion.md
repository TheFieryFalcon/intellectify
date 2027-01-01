---
skill: meth.probability.binomial-expansion
status: draft
terms:
  - term: Pascal's triangle
    definition: A triangle of numbers where row n lists nC0, nC1, …, nCn. Each entry inside the triangle is the sum of the two entries above it.
  - term: binomial expansion
    definition: The result of expanding (x + y)ⁿ. The coefficient of the term with y to the power r is nCr.
  - term: coefficient
    definition: The number multiplying a power of a variable. In 5x³ the coefficient of x³ is 5.
---
## Key ideas

**Pascal's triangle** starts and ends every row with 1, and every other entry is the sum of the two entries above it. Rows are counted from 0, so row 4 is 1, 4, 6, 4, 1.

```diagram
view: [-3.2, 3.2, -4.6, 0.5]
width: 300
alt: "Pascal's triangle, rows 0 to 5; the entries 4 and 6 in row 4 add to 10 in row 5"
points: {  }
draw:
  - { type: text, at: [0, 0], text: '1', pos: c }
  - { type: text, at: [-0.5, -0.8], text: '1', pos: c }
  - { type: text, at: [0.5, -0.8], text: '1', pos: c }
  - { type: text, at: [-1, -1.6], text: '1', pos: c }
  - { type: text, at: [0, -1.6], text: '2', pos: c }
  - { type: text, at: [1, -1.6], text: '1', pos: c }
  - { type: text, at: [-1.5, -2.4], text: '1', pos: c }
  - { type: text, at: [-0.5, -2.4], text: '3', pos: c }
  - { type: text, at: [0.5, -2.4], text: '3', pos: c }
  - { type: text, at: [1.5, -2.4], text: '1', pos: c }
  - { type: text, at: [-2, -3.2], text: '1', pos: c }
  - { type: text, at: [-1, -3.2], text: '4', pos: c }
  - { type: text, at: [0, -3.2], text: '6', pos: c }
  - { type: text, at: [1, -3.2], text: '4', pos: c }
  - { type: text, at: [2, -3.2], text: '1', pos: c }
  - { type: text, at: [-2.5, -4], text: '1', pos: c }
  - { type: text, at: [-1.5, -4], text: '5', pos: c }
  - { type: text, at: [-0.5, -4], text: '10', pos: c }
  - { type: text, at: [0.5, -4], text: '10', pos: c }
  - { type: text, at: [1.5, -4], text: '5', pos: c }
  - { type: text, at: [2.5, -4], text: '1', pos: c }
  - { type: vector, from: [-0.9, -3.4], to: [-0.6, -3.78], color: accent }
  - { type: vector, from: [-0.1, -3.4], to: [-0.4, -3.78], color: accent }
```

**The entries are combinations.** Row $n$ lists $\binom{n}{0}, \binom{n}{1}, \binom{n}{2}, \dots, \binom{n}{n}$. For example, row 4 is $\binom{4}{0} = 1$, $\binom{4}{1} = 4$, $\binom{4}{2} = 6$, $\binom{4}{3} = 4$, $\binom{4}{4} = 1$.

Here is why combinations follow the adding rule. Take $\binom{5}{2}$, the number of pairs from 5 people, and look at one of them, Ana.

- Pairs with Ana need 1 more person from the other 4: $\binom{4}{1} = 4$.
- Pairs without Ana need 2 people from the other 4: $\binom{4}{2} = 6$.

So $\binom{5}{2} = 4 + 6 = 10$, the sum of the two entries above it. The same argument works for every entry inside the triangle: $\binom{n+1}{r} = \binom{n}{r-1} + \binom{n}{r}$.

**Two patterns.** Each row reads the same forward and backward, because $\binom{n}{r} = \binom{n}{n-r}$. The entries of row $n$ add to $2^n$: each row uses every entry of the row above twice, so the total doubles from row to row, starting from 1.

**Expanding a power of a bracket.** Expand the first few powers and collect like terms:

$$(x + y)^2 = x^2 + 2xy + y^2$$
$$(x + y)^3 = x^3 + 3x^2y + 3xy^2 + y^3$$

A **coefficient** is the number multiplying a power of a variable. The coefficients here are 1, 2, 1 and 1, 3, 3, 1, which are rows 2 and 3 of the triangle. This is no accident.

To expand $(x + y)(x + y)(x + y)$, take either $x$ or $y$ from each bracket, multiply, and add up every possible result. A term $xy^2$ appears whenever $y$ is taken from 2 of the 3 brackets. There are $\binom{3}{2} = 3$ ways to choose those 2 brackets, so the coefficient of $xy^2$ is 3.

**The binomial expansion.** In the same way, the term with $y^r$ in $(x + y)^n$ comes from choosing $y$ from $r$ of the $n$ brackets and $x$ from the other $n - r$. So

$$(x + y)^n = \binom{n}{0}x^n + \binom{n}{1}x^{n-1}y + \binom{n}{2}x^{n-2}y^2 + \cdots + \binom{n}{n}y^n.$$

From each term to the next, the power of $x$ goes down by 1 and the power of $y$ goes up by 1. The two powers always add to $n$. There are $n + 1$ terms.

**A single term.** You don't need the whole expansion to find one term. The term with $y^r$ is

$$\binom{n}{r}x^{n-r}y^r.$$

**Constants and minus signs.** The $x$ and $y$ in the formula can stand for anything, such as $2x$ and $-3$. Put brackets around each one, because the power applies to all of it: $(2x)^3 = 8x^3$, not $2x^3$. A negative number gives alternating signs, since $(-3)^2 = 9$ but $(-3)^3 = -27$.

## Method

To expand the whole bracket:

1. Write the coefficients from row $n$ of Pascal's triangle.
2. Multiply by falling powers of the first term and rising powers of the second, each in brackets.
3. Simplify each term.

To find one term:

1. Write the general term $\binom{n}{r}(\text{first})^{n-r}(\text{second})^r$.
2. Find the value of $r$ that gives the power you want.
3. Substitute it and simplify, keeping any constants and signs.

## Worked examples

### Example 1
Expand $(x + 2)^4$.

1. Row 4 of Pascal's triangle is 1, 4, 6, 4, 1.
2. Use falling powers of $x$ and rising powers of 2: $x^4 + 4x^3(2) + 6x^2(2)^2 + 4x(2)^3 + (2)^4$.
3. Simplify: $x^4 + 8x^3 + 24x^2 + 32x + 16$.

### Example 2
Find the coefficient of $x^3$ in the expansion of $(2x - 3)^5$.

1. The first term is $2x$ and the second is $-3$, so the general term is $\binom{5}{r}(2x)^{5-r}(-3)^r$.
2. The power of $x$ is $5 - r$. For $x^3$ we need $r = 2$.
3. The term is $\binom{5}{2}(2x)^3(-3)^2 = 10 \times 8x^3 \times 9 = 720x^3$.
4. The coefficient is $720$.

### Example 3
Find the coefficient of $x^2$ in the expansion of $(3 + x)(1 + 2x)^6$.

1. A term in $x^2$ comes from $3$ times the $x^2$ term of $(1 + 2x)^6$, or from $x$ times its $x$ term.
2. In $(1 + 2x)^6$, the $x$ term is $\binom{6}{1}(2x) = 12x$ and the $x^2$ term is $\binom{6}{2}(2x)^2 = 15 \times 4x^2 = 60x^2$.
3. So the $x^2$ terms are $3 \times 60x^2 + x \times 12x = 180x^2 + 12x^2 = 192x^2$.
4. The coefficient is $192$.

## Watch out
- Rows and positions are counted from 0. The third entry in row 7 is $\binom{7}{2}$, not $\binom{7}{3}$.
- The power applies to the constant as well: $(2x)^3 = 8x^3$.
- "The term" includes the power of $x$, such as $720x^3$. "The coefficient" is just the number, $720$.
