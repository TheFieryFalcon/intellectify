---
skill: meth.probability.combinations
status: draft
terms:
  - term: combination
    definition: A selection of objects in which order doesn't matter. ⁿCᵣ, also written as n choose r, is the number of ways to choose r of n different objects.
  - term: factorial
    definition: The product of all the whole numbers from 1 up to n, written n!. For example, 4! = 4 × 3 × 2 × 1 = 24, and 0! is defined as 1.
---
## Key ideas

A **combination** is a selection in which order doesn't matter, such as a team or a handful of cards. The team {Ana, Ben, Cy} is the same team as {Cy, Ana, Ben}. A combination is an unordered set of objects, and all that matters is who or what is in it.

**Counting in stages.** If one choice can be made in $a$ ways and, whatever was chosen, a second choice can be made in $b$ ways, then the two together can be made in $a \times b$ ways. With 3 shirts and 4 hats there are $3 \times 4 = 12$ outfits.

**Factorials.** The **factorial** of a positive whole number $n$, written $n!$, is the product of the whole numbers from $n$ down to 1. For example, $4! = 4 \times 3 \times 2 \times 1 = 24$. This is the number of orders 4 people can stand in: 4 choices for the first place, 3 for the second, 2 for the third and 1 for the last. We also define $0! = 1$.

**From ordered picks to groups.** How many groups of 3 can be chosen from 5 people?

- First count the picks in order. There are 5 choices for the first person, 4 for the second and 3 for the third, so $5 \times 4 \times 3 = 60$ ordered picks.
- Each group of 3 people has been counted once for every order its members could be picked in, which is $3! = 6$ times.
- So the number of groups is $60 \div 6 = 10$.

**The notation.** The number of ways to choose $r$ objects from $n$ different objects is written $\binom{n}{r}$ or ${}^{n}C_{r}$, and is read "$n$ choose $r$". We have just found that $\binom{5}{3} = 10$.

**The formula.** The same steps work for any $n$ and $r$. The number of ordered picks is $n \times (n-1) \times \cdots$ with $r$ factors, and each group appears $r!$ times among them. Multiplying $5 \times 4 \times 3$ by $2!$ would complete it to $5!$, so $5 \times 4 \times 3 = \dfrac{5!}{2!}$. In general the ordered picks number $\dfrac{n!}{(n-r)!}$. Dividing by $r!$ gives

$$\binom{n}{r} = \frac{n!}{r!\,(n-r)!}.$$

Here $n$ is the number of objects to choose from, $r$ is the number chosen and $n - r$ is the number left out.

**Useful facts.**

- $\binom{n}{0} = 1$ and $\binom{n}{n} = 1$. There is one way to choose nobody and one way to choose everybody.
- $\binom{n}{1} = n$. A group of one is just one of the $n$ objects.
- $\binom{n}{r} = \binom{n}{n-r}$. Deciding which $r$ objects are in the group also decides which $n - r$ are out. So $\binom{10}{8} = \binom{10}{2} = 45$.

**Choosing from categories.** When a group needs a certain number from each category, count each category separately and multiply. If different numbers from each category are allowed, count each case and add.

**People who must or mustn't be chosen.** Someone who must be chosen takes up one place, so there is one fewer place to fill and one fewer person to choose from. Someone who mustn't be chosen is simply removed from the people to choose from.

**Probabilities by counting.** When a group is chosen at random, every group of that size is equally likely. Then

$$P(\text{event}) = \frac{\text{number of groups in the event}}{\text{total number of groups}}.$$

## Method

1. Check that order doesn't matter. If swapping two chosen objects gives the same result, count combinations.
2. Settle anyone who must or mustn't be chosen, and adjust the number of places and the number of people left.
3. For an exact number from each category, multiply the counts for the categories.
4. For "at least" or "at most", either add the separate cases or subtract the unwanted groups from the total. Use whichever has fewer cases.
5. For a probability, divide by the number of groups with no restrictions.

## Worked examples

### Example 1
Use the formula to evaluate $\binom{8}{5}$ without a calculator.

1. Substitute $n = 8$ and $r = 5$: $\binom{8}{5} = \dfrac{8!}{5!\,3!}$.
2. Write $8!$ as $8 \times 7 \times 6 \times 5!$ and cancel $5!$: $\dfrac{8 \times 7 \times 6}{3!}$.
3. Since $3! = 6$, the value is $8 \times 7 = 56$.

### Example 2
A panel of 3 teachers and 2 students is chosen from 5 teachers and 6 students.

(a) How many panels are possible?

(b) How many are possible if one particular student, Lena, must be on the panel?

1. **(a)** Choose the teachers: $\binom{5}{3} = 10$ ways. Choose the students: $\binom{6}{2} = 15$ ways.
2. Any group of teachers can go with any group of students, so there are $10 \times 15 = 150$ panels.
3. **(b)** Lena takes one of the student places. The other student comes from the remaining 5, in $\binom{5}{1} = 5$ ways.
4. The teachers are chosen as before, so there are $10 \times 5 = 50$ panels.

### Example 3
A box holds 4 red pens and 5 blue pens. Three pens are taken at random. Find the probability that at least one is red.

```diagram
view: [-0.2, 6.2, -0.4, 3.8]
width: 320
alt: "All 84 groups of 3 pens: the 10 with no red pen, and the 74 with at least one"
points: {  }
draw:
  - { type: polygon, points: [[0, 0], [6, 0], [6, 3], [0, 3]] }
  - { type: polygon, points: [[4.6, 0], [6, 0], [6, 3], [4.6, 3]], color: accent, fill: true }
  - { type: text, at: [2.3, 1.8], text: '\text{at least one red}', pos: c }
  - { type: text, at: [2.3, 1.1], text: '84 - 10 = 74', pos: c }
  - { type: text, at: [5.3, 1.8], text: '\text{no red}', pos: c }
  - { type: text, at: [5.3, 1.1], text: '10', pos: c }
  - { type: text, at: [3, 3.05], text: '\tbinom{9}{3} = 84', pos: n }
```

1. All groups of 3 from 9 pens: $\binom{9}{3} = 84$, all equally likely.
2. "At least one red" covers 1, 2 or 3 red pens. The only groups left out are those with no red pens, so it is quicker to subtract those.
3. With no red pens, all 3 come from the 5 blue: $\binom{5}{3} = 10$ groups.
4. So $84 - 10 = 74$ groups have at least one red pen, and $P(\text{at least one red}) = \dfrac{74}{84} = \dfrac{37}{42}$.

## Watch out
- Don't choose one red pen first and then any other two: a group with two red pens would be counted more than once.
- Multiply when a group needs people from one category *and* another. Add when you are combining separate cases.
- In a probability, count the top and bottom the same way. If the bottom ignores order, so must the top.
