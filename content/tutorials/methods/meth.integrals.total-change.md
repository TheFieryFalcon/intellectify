---
skill: meth.integrals.total-change
status: draft
terms:
  - term: total change
    definition: The final value of a quantity minus its starting value. It is the integral of the rate of change over the interval.
  - term: marginal cost
    definition: The rate of change of the total cost with respect to the number of items made, C′(x). It is roughly the cost of making one more item.
---
## Key ideas

**From a rate to a change.** Water runs into a tank at a steady 5 liters per minute. In 4 minutes, $5 \times 4 = 20$ liters go in. The change is the rate multiplied by the time.

If the rate isn't steady, this multiplication doesn't work for the whole 4 minutes. But over a very short time $\delta t$ the rate hardly changes, so the change is about $\text{rate} \times \delta t$. Adding up all these small changes, and letting $\delta t$ approach 0, gives a definite integral.

The [fundamental theorem](/methods/learn/meth.integrals.fundamental-theorem) says the same thing. If a quantity $Q$ has rate of change $Q'(t)$, then
$$\int_a^b Q'(t)\,dt = Q(b) - Q(a).$$

The right side is the **total change** in $Q$ from $t = a$ to $t = b$: the final value minus the starting value.

For example, suppose water runs in at $V'(t) = 6 + 2t$ liters per minute. The change in the first 4 minutes is
$$\int_0^4 (6 + 2t)\,dt = \Big[6t + t^2\Big]_0^4 = 40 \text{ liters}.$$

**Units.** The integral multiplies the unit of the rate by the unit of the variable. Liters per minute, integrated over minutes, gives liters. This is a good check that you have set up the right integral.

**The picture.** The total change is the signed area under the graph of the *rate*. Where the rate is positive, the quantity grows. Where the rate is negative, it shrinks.

```diagram
view: [-0.7, 7.2, -2.8, 4.8]
width: 340
axes: { x: t, y: "V'(t)" }
alt: "A falling line from height 4 at t = 0, crossing the t-axis at t = 4 and reaching −2 at t = 6. The region above the axis is labeled gained 8 and the region below is labeled lost 2"
points: { O: [0, 0], A: [0, 4], B: [4, 0], C: [6, 0], D: [6, -2] }
draw:
  - { type: polygon, points: [O, A, B], fill: true, color: good }
  - { type: polygon, points: [B, C, D], fill: true, color: bad }
  - { type: function, fn: '4 - x', domain: [0, 6.4], color: accent }
  - { type: text, at: [1.3, 1.1], text: '\text{gained 8}' }
  - { type: text, at: [5.2, -2.3], text: '\text{lost 2}' }
  - { type: text, at: [4, -0.45], text: '4' }
  - { type: text, at: [6, 0.45], text: '6' }
```

In this picture the tank gains 8 liters in the first 4 minutes and then loses 2. The total change is $8 - 2 = 6$ liters. The tank is fullest at $t = 4$, when the rate changes from positive to negative.

**Change is not amount.** The integral gives how much the quantity *changed*. It doesn't know how much there was at the start. To find the amount at a later time, add the change to the starting amount:
$$Q(b) = Q(a) + \int_a^b Q'(t)\,dt.$$

If the tank above held 10 liters at the start, it holds $10 + 6 = 16$ liters after 6 minutes.

**Something flowing out.** Read the words carefully. "Water leaks out at $r(t)$ liters per minute" means that the volume changes at a rate of $-r(t)$. So the amount left is the starting amount *minus* $\int r(t)\,dt$. If water flows in at one rate and out at another, then
$$V'(t) = \text{rate in} - \text{rate out}.$$

**Marginal rates.** The variable doesn't have to be time. If $C(x)$ dollars is the total cost of making $x$ items, its rate of change $C'(x)$ is the **marginal cost**, in dollars per item. It is roughly the cost of making one more item when $x$ have been made. In the same way, $R'(x)$ is the marginal revenue and $P'(x)$ is the marginal profit.

Integrating a marginal rate gives a total change. The extra cost of raising production from $a$ items to $b$ items is
$$C(b) - C(a) = \int_a^b C'(x)\,dx.$$

The cost of making nothing, $C(0)$, usually isn't 0. Rent has to be paid even if no items are made. So the total cost of $b$ items is $C(0) + \int_0^b C'(x)\,dx$. Revenue is different: selling nothing brings in nothing, so $R(0) = 0$.

## Method

1. Decide which quantity is changing, and write its rate of change. Give anything that flows out or is lost a minus sign.
2. Decide what is wanted: a change, or an amount.
3. Integrate the rate between the two times (or numbers of items). This is the change.
4. For an amount, add the starting amount.
5. Check the units and the sign.

**To find when the quantity is greatest or least**, find where the rate is 0 and changes sign. Then find the amount there.

**To find when the quantity reaches a given amount**, use a letter for the top limit, set up the equation and solve it.

## Worked examples

### Example 1
A candle burns so that its height changes at $H'(t) = -1.5 - 0.2t$ cm per hour, where $t$ is in hours. By how much does the height change in the first 5 hours?

1. The change is $\displaystyle\int_0^5 (-1.5 - 0.2t)\,dt = \Big[-1.5t - 0.1t^2\Big]_0^5$.
2. This is $-7.5 - 2.5 = -10$, so the candle gets 10 cm shorter.

### Example 2
The marginal cost of making $x$ chairs is $C'(x) = 40 + 0.3x$ dollars per chair, and the fixed costs are \$700. Find the cost of the first 60 chairs, and the extra cost of making 100 instead of 60.

1. The fixed costs are paid even if no chairs are made, so $C(0) = 700$.
2. $C(60) = 700 + \displaystyle\int_0^{60} (40 + 0.3x)\,dx = 700 + \Big[40x + 0.15x^2\Big]_0^{60} = 700 + 2400 + 540 = 3640$. The cost is \$3640.
3. The extra cost is $\Big[40x + 0.15x^2\Big]_{60}^{100} = (4000 + 1500) - (2400 + 540) = 2560$, which is \$2560. The fixed costs don't matter here, because they are paid either way.

### Example 3
A reservoir holds 50 megaliters of water. During a storm, water flows in at $12t - 3t^2$ megaliters per hour for $0 \le t \le 4$, and 9 megaliters per hour are let out. Find the greatest volume in the reservoir after $t = 1$.

1. The rate of change is $V'(t) = 12t - 3t^2 - 9 = -3(t - 1)(t - 3)$.
2. It is positive for $1 < t < 3$ and negative for $3 < t < 4$. So, from $t = 1$ on, the volume is greatest at $t = 3$.
3. $V(3) = 50 + \displaystyle\int_0^3 (12t - 3t^2 - 9)\,dt = 50 + \Big[6t^2 - t^3 - 9t\Big]_0^3 = 50 + (54 - 27 - 27) = 50$.
4. So the greatest volume is 50 megaliters. The reservoir loses some water in the first hour and gains exactly the same amount back in the next two.

## Watch out
- The integral of a rate gives a change. Add the starting amount if the question asks for an amount.
- A total change of 0 doesn't mean that nothing happened. The gains and losses may have canceled.
- The quantity is greatest where its rate changes from positive to negative, not where the rate is greatest.
