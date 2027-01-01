---
skill: chem.redox.electrode-potentials
status: draft
terms:
  - term: half-cell
    definition: An electrode in contact with both species of one half-equation, such as copper metal in a solution of copper(II) ions.
  - term: standard hydrogen electrode
    definition: The half-cell of hydrogen gas and hydrogen ions, whose potential is defined as 0 V. All other electrode potentials are measured against it.
  - term: standard conditions
    definition: A temperature of 25°C, a concentration of 1 mol L⁻¹ for every dissolved species, and a pressure of 100 kPa for every gas.
  - term: standard electrode potential
    definition: The potential difference between a half-cell and the standard hydrogen electrode, under standard conditions. It shows how strongly the species gains electrons.
  - term: cell potential
    definition: The potential difference between the two half-cells of a cell.
  - term: spontaneous
    definition: A spontaneous reaction can happen by itself, without energy from outside.
---
## Key ideas

**A number for the pull on electrons.** [Displacement reactions](/chemistry/learn/chem.redox.redox-reactions) show that $\ce{Ag+}$ takes electrons from copper, and $\ce{Cu^2+}$ takes them from zinc. Electrode potentials measure how strong this pull is.

A **half-cell** contains both species of one half-equation, such as copper metal in a solution of $\ce{Cu^2+}$ ions. When two half-cells are connected by a wire, electrons are pulled from one to the other. A voltmeter measures the *difference* between the two pulls, in volts (V).

**Measured against hydrogen.** The pull of one half-cell can't be measured alone, because electrons that are gained in one place must be lost in another. So one half-cell was chosen as the reference, and its potential was defined as exactly 0 V. This is the **standard hydrogen electrode**:

$$\ce{2H+(aq) + 2e- <=> H2(g)} \qquad E^\circ = 0.00\ \text{V}$$

The **standard electrode potential**, $E^\circ$, of any other half-cell is its potential difference from this one. It is measured under **standard conditions**: 25°C, 1 mol L⁻¹ for each dissolved species, and 100 kPa for each gas.

**Reading the table.** The data booklet writes every half-equation as a *reduction*. Here are some of them:

| Half-equation | $E^\circ$ (V) |
|---|---|
| $\ce{Cl2(g) + 2e- <=> 2Cl-(aq)}$ | $+1.36$ |
| $\ce{Ag+(aq) + e- <=> Ag(s)}$ | $+0.80$ |
| $\ce{Cu^2+(aq) + 2e- <=> Cu(s)}$ | $+0.34$ |
| $\ce{2H+(aq) + 2e- <=> H2(g)}$ | $0.00$ |
| $\ce{Fe^2+(aq) + 2e- <=> Fe(s)}$ | $-0.44$ |
| $\ce{Zn^2+(aq) + 2e- <=> Zn(s)}$ | $-0.76$ |

- The species on the *left* gain electrons, so they are oxidizing agents. The more positive $E^\circ$ is, the stronger the oxidizing agent. In this table, $\ce{Cl2}$ is the strongest.
- The species on the *right* lose electrons when the half-equation runs backward, so they are reducing agents. The more *negative* $E^\circ$ is, the stronger the reducing agent. Here, $\ce{Zn}$ is the strongest.

So a strong oxidizing agent has a weak reducing agent on the other side of its half-equation. $\ce{Cl2}$ gains electrons easily, so $\ce{Cl-}$ doesn't lose them easily.

**Predicting reactions.** Take two half-equations. The one with the higher $E^\circ$ pulls electrons more strongly, so it goes forward, as the reduction. The other one is reversed, and is the oxidation.

For copper and silver, $\ce{Ag+}$ has the higher value ($+0.80$ V). So $\ce{Ag+}$ is reduced, and copper is oxidized:

$$\ce{Cu(s) + 2Ag+(aq) -> Cu^2+(aq) + 2Ag(s)}$$

**Cell potential.** The **cell potential** is the difference between the two potentials:

$$E^\circ_\text{cell} = E^\circ(\text{reduction}) - E^\circ(\text{oxidation})$$

Use both values as they are in the table. For copper and silver, $E^\circ_\text{cell} = 0.80 - 0.34 = 0.46$ V.

You can also reverse the sign of the half-equation that is reversed, and add: $0.80 + (-0.34) = 0.46$ V. This is the same calculation. Do one or the other, not both.

Never multiply a potential, even when its half-equation is multiplied by 2. A volt is a joule for each coulomb of charge. With twice as many electrons, there is twice the energy *and* twice the charge, so the number of volts stays the same.

**What the sign means.**

- If $E^\circ_\text{cell}$ is positive, the reaction is **spontaneous**: it can happen without energy from outside.
- If it is negative, the reaction isn't spontaneous as it is written. The reverse reaction is.

**Limits of the prediction.** Some reactions with a positive $E^\circ_\text{cell}$ aren't seen, and some with a small negative value do happen. There are two reasons.

- *Rate.* $E^\circ$ says nothing about how fast a reaction is. If the [activation energy](/chemistry/learn/chem.rates.activation-energy) is high, the reaction may be too slow to notice. A layer of oxide on a metal can also stop the species from meeting.
- *Conditions.* $E^\circ$ values are for standard conditions. If the concentration, pressure or temperature is different, so is the potential. A higher concentration of a species on the left of a half-equation favors the reduction, so the potential increases. A higher concentration on the right lowers it.

## Method

To decide whether two species react:

1. Find the half-equation of each in the table. One species must be on the left (it is reduced) and the other on the right (it is oxidized).
2. Write $E^\circ_\text{cell} = E^\circ(\text{reduction}) - E^\circ(\text{oxidation})$.
3. If the answer is positive, the reaction is spontaneous under standard conditions. Combine the half-equations to write it.
4. If the question compares this with an experiment, think about the rate and the conditions.

## Worked examples

### Example 1
Which is the stronger reducing agent, tin or nickel?

1. Both metals are on the right: $\ce{Sn^2+ + 2e- <=> Sn}$ is $-0.14$ V, and $\ce{Ni^2+ + 2e- <=> Ni}$ is $-0.24$ V.
2. The more negative potential belongs to the stronger reducing agent.
3. So nickel is the stronger reducing agent.

### Example 2
Calculate the standard cell potential for $\ce{2Al(s) + 3Cu^2+(aq) -> 2Al^3+(aq) + 3Cu(s)}$.

1. $\ce{Cu^2+}$ is reduced: $E^\circ = +0.34$ V. Aluminum is oxidized: $E^\circ(\ce{Al^3+}/\ce{Al}) = -1.68$ V.
2. $E^\circ_\text{cell} = 0.34 - (-1.68) = 2.02$ V
3. The 2 and the 3 in the equation don't change the potentials.

### Example 3
Is a reaction expected when bromine water is added to a solution of iron(II) ions, under standard conditions?

1. $\ce{Br2 + 2e- <=> 2Br-}$ is $+1.08$ V. $\ce{Br2}$ is on the left, so it can be reduced.
2. $\ce{Fe^3+ + e- <=> Fe^2+}$ is $+0.77$ V. $\ce{Fe^2+}$ is on the right, so it can be oxidized.
3. $E^\circ_\text{cell} = 1.08 - 0.77 = +0.31$ V. This is positive, so the reaction is spontaneous: $\ce{Br2 + 2Fe^2+ -> 2Br- + 2Fe^3+}$
4. The prediction doesn't say how fast the reaction is.

## Watch out
- Iron is in the table twice. $\ce{Fe^2+}$ can be reduced to $\ce{Fe}$ ($-0.44$ V), or oxidized to $\ce{Fe^3+}$ ($+0.77$ V).
- Name the species, not the element. $\ce{Cu^2+}$ is an oxidizing agent, but $\ce{Cu}$ isn't.
- "Spontaneous" doesn't mean fast.
