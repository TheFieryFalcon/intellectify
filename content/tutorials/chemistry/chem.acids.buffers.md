---
skill: chem.acids.buffers
status: draft
terms:
  - term: buffer
    definition: A solution that contains a weak acid and its conjugate base in similar concentrations, and whose pH changes only slightly when a small amount of acid or base is added.
  - term: buffering capacity
    definition: How much acid or base a buffer can take up before its pH changes greatly.
---
## Key ideas

**A solution that resists change.** Add a little hydrochloric acid to water, and the pH falls sharply. Add the same amount to a **buffer**, and the pH hardly changes.

A buffer contains large, similar amounts of

- a *weak acid*, which can react with added base, and
- its *conjugate base*, which can react with added acid.

One example is ethanoic acid with sodium ethanoate, $\ce{CH3COONa}$. Another is ammonia with ammonium chloride. Here the weak acid is $\ce{NH4+}$ and its conjugate base is $\ce{NH3}$.

**The equilibrium in a buffer.** The two parts are linked:

$$\ce{CH3COOH(aq) + H2O(l) <=> CH3COO-(aq) + H3O+(aq)}$$

In ethanoic acid alone, there are many $\ce{CH3COOH}$ molecules but few $\ce{CH3COO-}$ ions. The salt supplies the ions, because it is completely ionized: $\ce{CH3COONa(s) -> CH3COO-(aq) + Na+(aq)}$. The mixture has a large amount of both.

**Adding acid.** The added $\ce{H3O+}$ ions raise $[\ce{H3O+}]$. By [Le Châtelier's principle](/chemistry/learn/chem.equilibrium.le-chatelier), the system shifts to the *left*:

$$\ce{CH3COO-(aq) + H3O+(aq) -> CH3COOH(aq) + H2O(l)}$$

There are plenty of $\ce{CH3COO-}$ ions, so most of the added $\ce{H3O+}$ is used up. $[\ce{H3O+}]$ ends only slightly higher, and the pH only slightly lower.

**Adding base.** The added $\ce{OH-}$ ions react with $\ce{H3O+}$, which lowers $[\ce{H3O+}]$. The system shifts to the *right*. More $\ce{CH3COOH}$ molecules ionize and replace most of the $\ce{H3O+}$. Overall, the weak acid uses up the hydroxide:

$$\ce{CH3COOH(aq) + OH-(aq) -> CH3COO-(aq) + H2O(l)}$$

There are plenty of $\ce{CH3COOH}$ molecules, so the pH ends only slightly higher.

**Why both parts are needed.** A solution of sodium ethanoate alone can take up acid, but it has hardly any weak acid to take up base. Hydrochloric acid with sodium chloride isn't a buffer at all. $\ce{Cl-}$ is the conjugate base of a strong acid, so it doesn't accept protons.

**Buffering capacity.** A buffer has limits. If more acid is added than there is conjugate base, nothing is left to take it up, and the pH falls sharply. The **buffering capacity** says how much acid or base the buffer can take up before this happens. It is large when

- the *concentrations* of the weak acid and the conjugate base are high, because there are more particles to react
- the two concentrations are *similar*, so the buffer can take up both acid and base.

Diluting a buffer hardly changes its pH, because both concentrations fall by the same factor. But it lowers the capacity.

**The pH of a buffer.** Two things decide the pH of a buffer.

- *Which weak acid it contains.* A stronger weak acid, with a larger $K_a$, gives a buffer with a lower pH.
- *The ratio of the two parts.* More of the weak acid lowers the pH, and more of the conjugate base raises it.

So first choose a pair whose pH with equal amounts is close to the one that is needed. Then adjust the ratio a little. A buffer works best when the two amounts are nearly equal, because it can then use up both acid and base.

**Making a buffer.** There are two usual ways.

- Mix a weak acid with a salt of its conjugate base.
- Mix a weak acid with *less* strong base than it needs. Part of the acid turns into its conjugate base, and the rest is left.

**A buffer in the blood.** Blood must stay close to pH 7.4. Carbonic acid and hydrogencarbonate ions help to keep it there:

$$\ce{H2CO3(aq) + H2O(l) <=> HCO3-(aq) + H3O+(aq)}$$

## Method

To explain how a buffer works:

1. Write the equilibrium, and say that both the weak acid and its conjugate base are present in large amounts.
2. State what the added substance does to $[\ce{H3O+}]$.
3. Say which way the system shifts, and which part of the buffer is used up. Give the equation.
4. Conclude that $[\ce{H3O+}]$, and so the pH, changes only *slightly*.

## Worked examples

### Example 1
Which of these mixtures is a buffer: $\ce{HNO3}$ with $\ce{KNO3}$, or $\ce{HF}$ with $\ce{KF}$?

1. $\ce{HNO3}$ is a strong acid, so $\ce{NO3-}$ doesn't accept protons. This mixture isn't a buffer.
2. $\ce{HF}$ is a weak acid, and $\ce{KF}$ supplies its conjugate base, $\ce{F-}$. This mixture is a buffer.

### Example 2
Explain what happens when a little sodium hydroxide is added to a buffer of $\ce{NH4Cl}$ and $\ce{NH3}$.

1. The equilibrium is $\ce{NH4+(aq) + H2O(l) <=> NH3(aq) + H3O+(aq)}$, with large amounts of $\ce{NH4+}$ and $\ce{NH3}$.
2. The added $\ce{OH-}$ ions react with $\ce{H3O+}$, so $[\ce{H3O+}]$ falls.
3. The system shifts to the right. $\ce{NH4+}$ ions donate protons and replace most of the $\ce{H3O+}$. Overall: $\ce{NH4+(aq) + OH-(aq) -> NH3(aq) + H2O(l)}$
4. $[\ce{H3O+}]$ ends only slightly lower, so the pH rises only slightly.

### Example 3
50.0 mL of 0.200 mol L⁻¹ propanoic acid is mixed with 30.0 mL of 0.100 mol L⁻¹ sodium hydroxide solution. Is the product a buffer?

1. $n(\ce{CH3CH2COOH}) = 0.200 \times 0.0500 = 0.0100$ mol and $n(\ce{NaOH}) = 0.100 \times 0.0300 = 0.00300$ mol
2. The hydroxide turns 0.00300 mol of the acid into $\ce{CH3CH2COO-}$. This leaves $0.0100 - 0.00300 = 0.00700$ mol of the acid.
3. The solution contains a weak acid and its conjugate base in similar amounts, so it is a buffer.

## Watch out
- A buffer doesn't keep the pH constant. It keeps the change small.
- Say which particle reacts: the conjugate base takes up added acid, and the weak acid takes up added base.
- A strong acid with its salt is never a buffer.
