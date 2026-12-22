---
skill: meth.differentiation.optimization
status: draft
terms:
  - term: optimization
    definition: Finding the input that makes a quantity as large or as small as possible.
  - term: constraint
    definition: A condition the variables must satisfy, such as a fixed perimeter. It lets you write one variable in terms of another.
---
## Key ideas

**What optimization is.** Many questions ask for the *best* choice: the largest box from a sheet of card, or the cheapest speed for a truck. Each choice of $x$ gives a value of some quantity, such as a volume. **Optimization** means finding the $x$ that gives the greatest or least value.

If the quantity is a function of $x$ on an interval, we already know how to do this. The global maximum and minimum are at a [stationary point](/methods/learn/meth.differentiation.curve-sketching) or at an end of the interval. The new part is building the function.

**Building the function.** Start by naming the quantity you want to optimize, and write a formula for it. The formula often has two variables. For a rectangle, the area is $A = xy$.

You can only differentiate with respect to one variable, so you need another fact that links them. It is called a **constraint**. Suppose the rectangle has a perimeter of 40 cm. Then
$$2x + 2y = 40, \qquad \text{so} \qquad y = 20 - x.$$

Substitute this to leave one variable:
$$A = x(20 - x) = 20x - x^2.$$

Two mistakes are common here. The *constraint* is the thing that is fixed, and the quantity to *optimize* is the thing that varies. Differentiate the second one, not the first.

**The domain.** In a real problem $x$ can't be any number. Lengths can't be negative, so $x \ge 0$ and $20 - x \ge 0$. The domain is $0 \le x \le 20$. Find the domain before you differentiate, because:

- it tells you which solutions of $\dfrac{dA}{dx} = 0$ to throw away;
- its ends might give the best value.

**Finding the optimum.** Differentiate, solve, and compare. Here $\dfrac{dA}{dx} = 20 - 2x$ is 0 at $x = 10$, where $A = 100$. At both ends $A = 0$. So the greatest area is 100 cm², when the rectangle is a square.

**Showing that it really is the maximum.** Solving $\dfrac{dA}{dx} = 0$ only finds the flat places. You need a reason why one of them is the greatest. Any one of these is enough:

1. compare its value with the values at the ends of the domain;
2. show that the derivative is positive before it and negative after it, all the way across the domain;
3. use the shape of a graph you know, such as a parabola that opens downward.

**When an end is the best.** Sometimes there is no stationary point inside the domain. Then the function rises all the way or falls all the way, and the best value is at an end. Suppose the rectangle above must fit in a space only 8 cm wide, so $0 \le x \le 8$. The stationary point $x = 10$ isn't allowed. The area increases all the way up to $x = 8$, so the best choice is $x = 8$, with $A = 96$.

The ends matter even more when you want the *opposite* of what the stationary point gives. If a graph has one local minimum in the domain, then its greatest value must be at an end.

**Volumes.** These give cubics. For an open box, cut a square of side $x$ from each corner of a rectangular sheet and fold up the sides. The height of the box is $x$. Each side of the base loses *two* squares, so it is $2x$ shorter than the sheet.

```diagram
view: [-0.8, 12.8, -1.4, 8.8]
width: 300
alt: "A rectangular sheet with a square of side x marked in each corner, and dashed fold lines joining the squares"
points: { A: [0, 0], B: [12, 0], C: [12, 8], D: [0, 8], P: [2, 0], Q: [2, 8], R: [10, 0], S: [10, 8], T: [0, 2], U: [12, 2], V: [0, 6], W: [12, 6] }
draw:
  - { type: polygon, points: [A, B, C, D], color: accent }
  - { type: segment, from: P, to: Q, color: muted, dashed: true }
  - { type: segment, from: R, to: S, color: muted, dashed: true }
  - { type: segment, from: T, to: U, color: muted, dashed: true }
  - { type: segment, from: V, to: W, color: muted, dashed: true }
  - { type: text, at: [1, -0.7], text: 'x' }
  - { type: text, at: [6, 4], text: '\text{base}' }
```

## Method

1. Draw a diagram and name the lengths.
2. Write a formula for the quantity to be optimized.
3. If it has two variables, use the constraint to remove one.
4. Find the domain.
5. Differentiate, and solve for 0. Keep the solutions in the domain.
6. Compare with the ends, or use the sign of the derivative, to justify the answer.
7. Answer the question that was asked: the best $x$, the best value, or both, with units.

## Worked examples

### Example 1
The profit from making $x$ hundred cards is $P = 60x - 5x^2 - 100$ dollars, for $0 \le x \le 10$. Find the greatest profit.

1. $\dfrac{dP}{dx} = 60 - 10x$, which is 0 at $x = 6$.
2. $P$ is a parabola that opens downward, so this is its maximum.
3. $P = 360 - 180 - 100 = 80$. The greatest profit is \$80.

### Example 2
Two positive numbers $x$ and $y$ add to 9. Find the greatest value of $x^2y$.

1. The constraint gives $y = 9 - x$, so the quantity is $Q = x^2(9 - x) = 9x^2 - x^3$, for $0 < x < 9$.
2. $\dfrac{dQ}{dx} = 18x - 3x^2 = 3x(6 - x)$, which is 0 at $x = 6$ in the domain.
3. It is positive for $0 < x < 6$ and negative for $6 < x < 9$, so this is the greatest value.
4. $Q = 36 \times 3 = 108$, when $x = 6$ and $y = 3$.

### Example 3
An open box is made from a 24 cm by 9 cm sheet by cutting equal squares from the corners. Find its greatest volume.

1. With squares of side $x$ cm, $V = x(24 - 2x)(9 - 2x) = 4x^3 - 66x^2 + 216x$.
2. The shorter side needs $9 - 2x \ge 0$, so $0 \le x \le 4.5$.
3. $\dfrac{dV}{dx} = 12x^2 - 132x + 216 = 12(x - 2)(x - 9)$. In the domain this is 0 only at $x = 2$.
4. $V = 0$ at both ends, and $V = 2 \times 20 \times 5 = 200$ at $x = 2$. The greatest volume is 200 cm³.

## Watch out
- Differentiate the quantity you want to optimize, not the constraint.
- Throw away solutions outside the domain, and check the ends.
- "Find the dimensions" and "find the greatest volume" are different questions.
