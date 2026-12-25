---
skill: chem.redox.electrolytic-cells
status: draft
terms:
  - term: electrolytic cell
    definition: A cell in which an external power supply drives a redox reaction that isn't spontaneous. It changes electrical energy into chemical energy.
  - term: electrolysis
    definition: The process of driving a non-spontaneous redox reaction with an electric current.
  - term: electrorefining
    definition: Purifying a metal by electrolysis, with the impure metal as the anode and the pure metal as the cathode.
  - term: anode mud
    definition: The solid that falls below the anode during electrorefining. It contains the metals that aren't oxidized, such as silver and gold.
  - term: electroplating
    definition: Covering an object with a thin layer of a metal by electrolysis, with the object as the cathode.
---
## Key ideas

**Push the reaction backward.** A [galvanic cell](/chemistry/learn/chem.redox.galvanic-cells) with zinc and copper produces 1.10 V, because $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ is spontaneous. The reverse reaction isn't. But it can be *driven*, if a power supply pushes the electrons the other way with a voltage above 1.10 V.

A cell in which an external power supply drives a non-spontaneous reaction is an **electrolytic cell**. The process is called **electrolysis**. Electrical energy is changed into chemical energy.

**The electrodes.** The power supply pulls electrons out of one electrode and pushes them into the other.

- The electrode connected to the *positive* terminal loses electrons to the power supply. Oxidation happens there, so it is the *anode*.
- The electrode connected to the *negative* terminal receives electrons. Reduction happens there, so it is the *cathode*.

Oxidation is at the anode and reduction is at the cathode in *every* cell. Only the signs are different.

| | Galvanic cell | Electrolytic cell |
|---|---|---|
| Reaction | spontaneous | not spontaneous |
| Cell potential | positive | negative |
| Energy change | chemical to electrical | electrical to chemical |
| Anode | oxidation, negative | oxidation, positive |
| Cathode | reduction, positive | reduction, negative |
| Electrons in the wire | anode to cathode | anode to cathode |
| Containers | two half-cells and a salt bridge | often one container |

One container is enough for many electrolytic cells. The reactants don't react by themselves, so they don't have to be kept apart.

**The voltage needed.** The power supply must provide more than the size of the negative cell potential. For $\ce{2H2O(l) -> 2H2(g) + O2(g)}$, the standard cell potential is $0.00 - 1.23 = -1.23$ V, so more than 1.23 V is needed.

**Refining copper.** Copper from a furnace is about 99% pure. The impurities make it a worse conductor, so it is purified by **electrorefining**.

- The *anode* is the impure copper: $\ce{Cu(s) -> Cu^2+(aq) + 2e-}$
- The *cathode* is a thin sheet of pure copper: $\ce{Cu^2+(aq) + 2e- -> Cu(s)}$
- The *electrolyte* is a solution of copper(II) sulfate and sulfuric acid.

Overall, copper moves from the anode to the cathode. The two half-equations are the reverse of each other, so the standard cell potential is 0 V, and a low voltage is enough. It is carefully controlled, so the impurities are left behind:

- *Zinc, iron and nickel* are more easily oxidized than copper. They dissolve from the anode, as $\ce{Zn^2+}$, $\ce{Fe^2+}$ and $\ce{Ni^2+}$. But these ions are weaker oxidizing agents than $\ce{Cu^2+}$, so they aren't reduced at the cathode. They stay in the solution.
- *Silver, gold and platinum* are less easily oxidized than copper. They don't lose electrons at this voltage. As the copper around them dissolves, they fall to the bottom as a solid, the **anode mud**. They are valuable, and are collected.

**Electroplating.** In **electroplating**, an object is covered with a thin layer of another metal, to protect it or to improve its appearance. To plate a spoon with silver:

- The *cathode* is the spoon. Silver forms on it: $\ce{Ag+(aq) + e- -> Ag(s)}$
- The *anode* is pure silver: $\ce{Ag(s) -> Ag+(aq) + e-}$
- The *electrolyte* contains silver ions.

For every silver ion that is reduced at the spoon, one is produced at the anode. So the concentration of $\ce{Ag+}$ stays the same. The object must be clean, and must conduct electricity.

## Method

To describe an electrolytic cell:

1. Find the electrode connected to the positive terminal. It is the anode. The other is the cathode.
2. At the anode, look for the species that is oxidized most easily (the metal of the anode, or an ion). At the cathode, look for the species that is reduced most easily.
3. Write both half-equations, and combine them if the overall equation is needed.
4. For the voltage, find the standard cell potential of the overall reaction. It is negative, or 0 V if both electrodes are the same metal in a solution of its ions. The power supply must provide more than its size.

## Worked examples

### Example 1
An iron key is going to be plated with nickel. State what is used as each electrode and as the electrolyte.

1. The object is the cathode, so the key is connected to the negative terminal.
2. The anode is nickel, connected to the positive terminal.
3. The electrolyte is a solution that contains $\ce{Ni^2+}$ ions, such as nickel(II) sulfate.

### Example 2
Molten potassium iodide is electrolyzed with graphite electrodes. Write the half-equations.

1. The only ions are $\ce{K+}$ and $\ce{I-}$.
2. At the anode, iodide ions are oxidized: $\ce{2I- -> I2 + 2e-}$
3. At the cathode, potassium ions are reduced: $\ce{K+ + e- -> K}$

### Example 3
Impure copper contains some lead and some gold. Explain what happens to each when it is refined.

1. Lead ($-0.13$ V) has a lower potential than copper ($+0.34$ V), so it is oxidized at the anode: $\ce{Pb -> Pb^2+ + 2e-}$.
2. The electrolyte contains sulfate ions, so $\ce{Pb^2+}$ precipitates as lead(II) sulfate and joins the anode mud.
3. Gold ($+1.50$ V) has a higher potential than copper, so it isn't oxidized. It falls into the anode mud as the metal.
4. Neither reaches the cathode, so the copper there is pure.

## Watch out
- The anode is *positive* in an electrolytic cell, and negative in a galvanic cell. Decide which electrode it is from the oxidation, not from the sign.
- The object to be plated is the cathode, not the anode.
- The impurities that stay in the solution aren't the ones in the anode mud. Compare each metal with copper.
