---
skill: spec.differential-equations.modeling
status: draft
terms:
  - term: logistic equation
    definition: The differential equation dP/dt = rP(1 − P/K), for growth that slows as P approaches K.
  - term: carrying capacity
    definition: The value K that a quantity obeying the logistic equation levels off toward.
---
## Key ideas

**From words to an equation.** A rate of change is a derivative with respect to time: "the rate at which $Q$ changes" is $\dfrac{dQ}{dt}$. "Proportional to" means "equals a constant times", so "$Q$ decreases at a rate proportional to $Q$" is
$$\frac{dQ}{dt} = -kQ, \quad k > 0.$$
Writing $k > 0$ and a minus sign makes the direction of change clear. A model is then solved by [separating the variables](/specialist/learn/spec.differential-equations.separable), with the constants found from data.

**Rate in minus rate out.** When something flows in and out, its rate of change is the rate in minus the rate out. For example, a tank holds 100 L of salty water, with $S$ kg of salt. Pure water flows in at 2 L/min and the mixture flows out at 2 L/min. Each liter that leaves carries $\dfrac{S}{100}$ kg of salt, so salt leaves at $\dfrac{2S}{100}$ kg/min and none comes in:
$$\frac{dS}{dt} = -\frac{S}{50}.$$

**Growth toward a limiting value.** Many quantities change at a rate proportional to their distance from a fixed value $L$:
$$\frac{dy}{dt} = k(L - y), \quad k > 0.$$
To solve it, separate: $\displaystyle\int \frac{1}{L - y}\,dy = \int k\,dt$. The left side is $-\ln|L - y|$ (the derivative of $L - y$ is $-1$), so
$$-\ln|L - y| = kt + c, \quad\text{so}\quad L - y = Ae^{-kt}$$
for some constant $A$. At $t = 0$, $y = y_0$, so $A = L - y_0$, and
$$y = L - (L - y_0)e^{-kt}.$$
The gap $L - y$ shrinks exponentially, so $y$ levels off toward $L$. Newton's law of cooling is an example: a hot drink in a room at $20$°C cools at a rate proportional to how much hotter than the room it is, so $\dfrac{dT}{dt} = -k(T - 20)$, and $T = 20 + (T_0 - 20)e^{-kt}$.

**The logistic equation.** Simple growth $\dfrac{dP}{dt} = rP$ goes on for ever. Real populations level off, because food and space run out. The **logistic equation** is
$$\frac{dP}{dt} = rP\left(1 - \frac{P}{K}\right),$$
where $r > 0$ is the growth rate when $P$ is small and $K > 0$ is the **carrying capacity**. When $P$ is small, the bracket is about 1 and growth is almost $rP$. As $P$ approaches $K$, the bracket approaches 0 and growth stops. The constant solutions are $P = 0$ and $P = K$, and any population that starts between them rises toward $K$.

**Solving it.** First write the right side as one fraction: $rP\left(1 - \dfrac{P}{K}\right) = \dfrac{rP(K - P)}{K}$. Separating,
$$\int \frac{K}{P(K - P)}\,dP = \int r\,dt.$$
By [partial fractions](/specialist/learn/spec.integration.log-partial-fractions), $\dfrac{K}{P(K - P)} = \dfrac{1}{P} + \dfrac{1}{K - P}$ (put them over a common denominator to check). For $0 < P < K$, these integrate to $\ln P - \ln(K - P)$, so
$$\ln\left(\frac{P}{K - P}\right) = rt + c, \quad\text{so}\quad \frac{P}{K - P} = Be^{rt},$$
where $B = e^{c}$. To make $P$ the subject, multiply out: $P = KBe^{rt} - PBe^{rt}$, so $P(1 + Be^{rt}) = KBe^{rt}$. Dividing top and bottom by $Be^{rt}$, and writing $A = \dfrac{1}{B}$,
$$P = \frac{K}{1 + Ae^{-rt}}.$$
At $t = 0$ this gives $P_0 = \dfrac{K}{1 + A}$, where $P_0$ is the starting population, so $A = \dfrac{K - P_0}{P_0}$.

**Fastest growth at half the carrying capacity.** The rate $rP\left(1 - \dfrac{P}{K}\right) = \dfrac{r}{K}P(K - P)$ is a quadratic in $P$ with roots 0 and $K$, so it is largest halfway between, at $P = \dfrac{K}{2}$. There the growth rate is $\dfrac{r}{K} \times \dfrac{K}{2} \times \dfrac{K}{2} = \dfrac{rK}{4}$. The gradient of the graph of $P$ against $t$ stops increasing and starts decreasing there, so that is its point of inflection.

```diagram
view: [-1, 16, -1.5, 11.8]
width: 300
axes: { x: 't', y: 'P\ (\text{hundreds})', ticks: [2, 4] }
alt: "A logistic curve P = 1000/(1 + 9e^(-0.5t)), in hundreds: it starts at 1, rises fastest at 5 (half the carrying capacity), and levels off toward the dashed line at 10"
draw:
  - { type: line, y: 10, dashed: true, color: muted }
  - { type: function, fn: '10/(1 + 9e^(-0.5x))', domain: [0, 16] }
  - { type: point, at: [4.394, 5], label: '\tfrac{K}{2}', pos: nw }
  - { type: text, at: [13.5, 10.8], text: 'K', pos: c }
```

**Logistic models in context.** The same equation describes a rumor or a disease spreading through a fixed population (spread is fastest when half have heard), a chemical reaction that speeds itself up, and sales of a new product in a market of fixed size.

## Method

1. Name the variables and units. Turn each rate statement into a term; for flows, rate in minus rate out.
2. Solve by separating variables.
3. Use the given data to find the constants, one equation per unknown.
4. Answer the question in context, with units, and check the long-term behavior makes sense.

## Worked examples

### Example 1
A cup of tea at $90$°C is left in a room at $20$°C. After 5 minutes it is at $60$°C. Find its temperature after 10 minutes, using Newton's law of cooling.

1. Using $T = 20 + (T_0 - 20)e^{-kt}$ with $T_0 = 90$: $T = 20 + 70e^{-kt}$.
2. At $t = 5$: $60 = 20 + 70e^{-5k}$, so $70e^{-5k} = 40$ and $e^{-5k} = \dfrac{4}{7}$.
3. $k$ isn't needed: $e^{-10k} = \left(e^{-5k}\right)^2 = \left(\dfrac{4}{7}\right)^2 = \dfrac{16}{49}$, so $T = 20 + 70 \times \dfrac{16}{49} = \dfrac{300}{7} \approx 42.9$°C.

### Example 2
$\dfrac{dP}{dt} = 0.5P\left(1 - \dfrac{P}{1000}\right)$ and $P(0) = 100$. Find $P(t)$, and when $P = 500$.

1. $K = 1000$, $r = 0.5$, $A = \dfrac{1000 - 100}{100} = 9$, so $P = \dfrac{1000}{1 + 9e^{-0.5t}}$.
2. $P = 500$ when $1 + 9e^{-0.5t} = 2$, so $e^{-0.5t} = \dfrac{1}{9}$. Taking logs, $-0.5t = \ln\dfrac{1}{9} = -\ln 9$, so $t = 2\ln 9 \approx 4.39$.

### Example 3
For the tank of salty water above, with 5 kg of salt at the start, find how long it takes for the salt to halve.

1. Separate $\dfrac{dS}{dt} = -\dfrac{S}{50}$: $\displaystyle\int \frac{1}{S}\,dS = \int -\frac{1}{50}\,dt$, so $\ln S = -\dfrac{t}{50} + c$ and $S = Ae^{-t/50}$. At $t = 0$, $S = 5$, so $S = 5e^{-t/50}$.
2. $S = 2.5$ when $e^{-t/50} = \dfrac{1}{2}$, so $-\dfrac{t}{50} = -\ln 2$ and $t = 50\ln 2 \approx 34.7$ minutes.

## Watch out
- A decreasing quantity needs a negative rate: write $-k$ with $k > 0$.
- In a flow problem, the concentration leaving is the amount divided by the volume.
- The logistic solution's constant is $A = \dfrac{K - P_0}{P_0}$, not $P_0$.
