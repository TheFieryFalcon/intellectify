---
skill: chem.acids.ph-calculations
status: draft
terms:
  - term: self-ionization
    definition: The reaction in which one water molecule donates a proton to another, forming H₃O⁺ and OH⁻.
  - term: ionization constant of water
    definition: The product [H₃O⁺][OH⁻], which has the same value in every solution in water at a given temperature. Its symbol is Kw.
---
## Key ideas

**Water reacts with itself.** In pure water, a very small number of molecules transfer a proton to another molecule. This is the **self-ionization** of water:

$$\ce{H2O(l) + H2O(l) <=> H3O+(aq) + OH-(aq)}$$

Water is a liquid that acts as the solvent, so it is left out of the [equilibrium law expression](/chemistry/learn/chem.equilibrium.equilibrium-constant). What remains is the **ionization constant of water**:

$$K_w = [\ce{H3O+}][\ce{OH-}] = 1.00 \times 10^{-14}\ \text{at 25°C}$$

This is true in *every* solution in water, not only in pure water. If one of the two concentrations is higher, the other is lower. So either one can be found from the other:

$$[\ce{H3O+}] = \frac{K_w}{[\ce{OH-}]}$$

In pure water the two concentrations are equal, so each is $\sqrt{1.00 \times 10^{-14}} = 1.00 \times 10^{-7}$ mol L⁻¹ at 25°C.

**Kw changes with temperature.** Self-ionization is endothermic. At a higher temperature $K_w$ is larger, so pure water contains more of both ions, and its pH is below 7. It is still *neutral*, because $[\ce{H3O+}] = [\ce{OH-}]$. A solution is neutral when these are equal, whatever its pH.

**The definition of pH.** The [pH scale](/chemistry/learn/chem.solutions.ph-scale) is based on powers of 10. The logarithm $\log_{10} x$ is the power of 10 that gives $x$. For example, $\log_{10} 0.001 = -3$, because $10^{-3} = 0.001$. So

$$\text{pH} = -\log_{10}[\ce{H3O+}] \qquad\text{and}\qquad [\ce{H3O+}] = 10^{-\text{pH}}$$

This works for values between the powers of 10 too. If $[\ce{H3O+}] = 0.0200$ mol L⁻¹, then $\text{pH} = -\log_{10} 0.0200 = 1.70$.

**Strong acids.** A strong acid is completely ionized. For a monoprotic one, $[\ce{H3O+}]$ is equal to the concentration of the acid. In 0.0500 mol L⁻¹ hydrochloric acid, $[\ce{H3O+}] = 0.0500$ mol L⁻¹, and the pH is 1.30.

**Strong bases.** Find $[\ce{OH-}]$ first, then $[\ce{H3O+}]$, then the pH. A formula such as $\ce{Ba(OH)2}$ gives *two* $\ce{OH-}$ ions, so in 0.0100 mol L⁻¹ barium hydroxide, $[\ce{OH-}] = 0.0200$ mol L⁻¹.

**Dilution.** The amount of the acid stays the same and the volume increases:

$$c_1V_1 = c_2V_2$$

Find the new concentration first, and then the pH. Never do arithmetic with the pH values themselves, because they are logarithms.

**Mixing an acid with a base.** $\ce{H3O+}$ and $\ce{OH-}$ react in the ratio 1 : 1. Find the amount of each, subtract to find what is left over, and divide by the *total* volume.

**Significant figures of a pH.** In a pH, the figures before the decimal point only show the power of 10. The figures *after* it show the precision. So a concentration with 3 significant figures gives a pH with 3 decimal places. For example, $[\ce{H3O+}] = 0.0200$ mol L⁻¹ gives a pH of 1.699. In most questions, 3 significant figures in the pH are enough: 1.70.

## Method

To find the pH after mixing a strong acid and a strong base:

1. Find $n(\ce{H3O+})$ and $n(\ce{OH-})$ with $n = cV$. Count two $\ce{OH-}$ for a formula such as $\ce{Ca(OH)2}$.
2. Subtract the smaller amount from the larger one. What is left is in excess.
3. Divide by the total volume to find its concentration.
4. If $\ce{OH-}$ is in excess, use $K_w$ to find $[\ce{H3O+}]$.
5. Calculate the pH, and check that it is on the right side of 7.

## Worked examples

### Example 1
Calculate the pH of 0.0800 mol L⁻¹ nitric acid.

1. Nitric acid is a strong monoprotic acid, so $[\ce{H3O+}] = 0.0800$ mol L⁻¹.
2. $\text{pH} = -\log_{10} 0.0800 = 1.10$

### Example 2
Calculate the pH of 0.0250 mol L⁻¹ calcium hydroxide solution at 25°C.

1. $\ce{Ca(OH)2}$ gives two hydroxide ions: $[\ce{OH-}] = 2 \times 0.0250 = 0.0500$ mol L⁻¹
2. $[\ce{H3O+}] = \dfrac{1.00 \times 10^{-14}}{0.0500} = 2.00 \times 10^{-13}$ mol L⁻¹
3. $\text{pH} = -\log_{10}(2.00 \times 10^{-13}) = 12.7$

### Example 3
40.0 mL of 0.100 mol L⁻¹ hydrochloric acid is mixed with 60.0 mL of 0.0500 mol L⁻¹ sodium hydroxide solution. Calculate the pH.

1. $n(\ce{H3O+}) = 0.100 \times 0.0400 = 0.00400$ mol
2. $n(\ce{OH-}) = 0.0500 \times 0.0600 = 0.00300$ mol
3. $n(\ce{H3O+}\ \text{in excess}) = 0.00400 - 0.00300 = 0.00100$ mol
4. $[\ce{H3O+}] = \dfrac{0.00100}{0.100} = 0.0100$ mol L⁻¹, because the total volume is 100.0 mL
5. $\text{pH} = -\log_{10} 0.0100 = 2.00$

## Watch out
- For a base, $-\log_{10}[\ce{OH-}]$ isn't the pH. Use $K_w$ to find $[\ce{H3O+}]$ first.
- After mixing, divide by the total volume, not by the volume of one solution.
- A pH of 7 means neutral only at 25°C.
