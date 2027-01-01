---
skill: chem.rates.measuring-rates
status: draft
terms:
  - term: rate of reaction
    definition: How fast a reaction happens. It is the amount of a product formed, or of a reactant used up, in each unit of time.
  - term: average rate
    definition: The change in a quantity over a stretch of time, divided by the length of that time.
  - term: initial rate
    definition: The rate of a reaction at the moment it starts, which is given by the gradient of the graph at time zero.
  - term: catalyst
    definition: A substance that increases the rate of a reaction without being used up by it.
  - term: independent variable
    definition: The quantity that is changed on purpose in an experiment.
  - term: dependent variable
    definition: The quantity that is measured in an experiment to see the effect of the change.
  - term: controlled variable
    definition: A quantity that is kept the same in every trial of an experiment, so that it can't affect the result.
---
## Key ideas

**What a rate is.** Some reactions finish in less than a second, and others take years. The **rate of reaction** says how fast a reaction happens. It is the amount of a product formed in each unit of time, or the amount of a reactant used up in each unit of time.

$$\text{average rate} = \frac{\text{change in the quantity}}{\text{time taken}}$$

This is an **average rate**, because the rate can change during that time. The unit depends on what was measured. If 30 mL of gas forms in 20 s, the average rate is $30 \div 20 = 1.5\ \text{mL s}^{-1}$.

**Following a product.** Look for something about the product that can be measured while the reaction goes on.

- *A gas:* collect it in a gas syringe and read its volume at regular times.
- *A gas that escapes:* put the open flask on a balance. The mass falls as the gas leaves.
- *A precipitate:* time how long it takes until a mark under the flask can't be seen.

**Following a reactant.** A reactant is used up, so its amount falls. Its concentration can be found from the color of the solution, for example, or by testing small samples. A rate is given as a positive number, so for a reactant use the size of the decrease.

**Different substances, different rates.** The rates at which the substances change are in the ratio of their coefficients. In

$$\ce{2H2O2(aq) -> 2H2O(l) + O2(g)}$$

2 mol of hydrogen peroxide is used up for every 1 mol of oxygen that forms. So the number of moles of hydrogen peroxide falls twice as fast as the number of moles of oxygen rises. Always say which substance a rate is for.

**Reading a graph.** Plot the quantity against time. The *gradient* of the graph at any moment is the rate at that moment.

```diagram
view: [-0.9, 9.4, -0.9, 6.8]
width: 380
alt: A graph of the volume of gas against time. The curve rises steeply at first, then less and less steeply, and becomes horizontal at 5 units.
axes: { x: '\text{time}', y: '\text{volume of gas}' }
draw:
  - { type: function, fn: '5(1 - e^(-0.7x))', domain: [0, 9] }
  - { type: text, at: [2.1, 1.6], text: '\text{fastest}' }
  - { type: text, at: [3.7, 3.7], text: '\text{slower}' }
  - { type: text, at: [7.4, 5.5], text: '\text{stopped}' }
```

- The graph is steepest at the start, so the **initial rate** is the highest rate.
- It becomes less steep as the reactants are used up, so the rate falls.
- It becomes horizontal when one reactant has been used up. The gradient is 0, and the reaction has stopped.

If the graph shows a *reactant*, it falls instead, steeply at first and then less steeply.

**The final amount is a different question.** The height where the graph becomes horizontal shows how much product forms in total. It depends only on the amounts of the reactants, not on the rate. Two experiments can finish at the same height with one much faster than the other.

**What changes the rate.** Experiments show that most reactions are faster when

- the *concentration* of a dissolved reactant is higher
- the *pressure* of a gaseous reactant is higher
- the *temperature* is higher
- a solid reactant has a larger *surface area*, for example because it is a powder
- a **catalyst** is present, which is a substance that speeds up the reaction without being used up.

**A fair experiment.** To find the effect of one condition, change only that condition.

- The **independent variable** is the one you change, such as the temperature.
- The **dependent variable** is the one you measure, such as the time to collect 40 mL of gas.
- The **controlled variables** are all the others that could affect the rate. Keep them the same in every trial.

If two conditions change together, you can't tell which one caused the difference.

Repeat each trial as well. Results that agree show that the measurements are reliable, and an average reduces the effect of random errors.

## Method

To calculate a rate:

1. Find the change in the quantity between the two times.
2. Divide it by the time between them.
3. Give the unit, such as $\text{g s}^{-1}$ or $\text{mol L}^{-1}\,\text{s}^{-1}$.
4. For the rate of another substance, change to moles and use the ratio of the coefficients.

To plan an experiment:

1. Name the independent variable and at least two values for it.
2. Name the dependent variable, and say how it is measured.
3. List the controlled variables, and say how to keep them the same.
4. Say what result would support the hypothesis.

## Worked examples

### Example 1
The concentration of a dye falls from 0.300 mol L⁻¹ to 0.180 mol L⁻¹ in 40.0 s. Calculate the average rate at which the dye is used up.

1. The decrease is $0.300 - 0.180 = 0.120\ \text{mol L}^{-1}$.
2. The average rate is $\dfrac{0.120}{40.0} = 0.00300\ \text{mol L}^{-1}\,\text{s}^{-1}$.

### Example 2
Hydrogen peroxide decomposes, and oxygen forms at $0.0150\ \text{mol min}^{-1}$. Find the rate at which hydrogen peroxide is used up.

1. The equation is $\ce{2H2O2 -> 2H2O + O2}$.
2. The ratio of $\ce{H2O2}$ to $\ce{O2}$ is 2 : 1.
3. So hydrogen peroxide is used up at $2 \times 0.0150 = 0.0300\ \text{mol min}^{-1}$.

### Example 3
Plan an experiment to test the hypothesis that zinc reacts faster with sulfuric acid at a higher concentration.

1. The independent variable is the concentration of the acid, for example 0.5, 1.0 and 2.0 mol L⁻¹.
2. The dependent variable is the time taken to collect 30 mL of hydrogen in a gas syringe.
3. The controlled variables are the temperature (use a water bath), the volume of acid, and the mass and size of the zinc pieces.
4. Do each trial three times and compare the average times. A shorter time at a higher concentration supports the hypothesis.

## Watch out
- A shorter *time* means a higher *rate*.
- The end of the curve shows how much product formed, not how fast.
- "Keep everything the same" earns no points. Name each controlled variable.
