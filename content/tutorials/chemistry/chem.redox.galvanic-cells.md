---
skill: chem.redox.galvanic-cells
status: draft
terms:
  - term: galvanic cell
    definition: A cell in which a spontaneous redox reaction produces an electric current. It changes chemical energy into electrical energy.
  - term: electrode
    definition: A conductor through which electrons enter or leave a cell.
  - term: anode
    definition: The electrode at which oxidation happens.
  - term: cathode
    definition: The electrode at which reduction happens.
  - term: electrolyte
    definition: A solution or molten substance that contains ions that are free to move, so it conducts electricity.
  - term: salt bridge
    definition: A connection between two half-cells that contains a salt solution. Its ions move into the half-cells and keep them neutral.
  - term: external circuit
    definition: The path outside a cell, such as a wire and a lamp, that electrons flow through.
  - term: primary cell
    definition: A galvanic cell that can't be recharged.
  - term: secondary cell
    definition: A galvanic cell that can be recharged, because its reactions can be reversed by an external power supply.
  - term: fuel cell
    definition: A galvanic cell that is supplied with its reactants all the time, from outside.
---
## Key ideas

**Separate the two halves.** When zinc is placed in copper(II) sulfate solution, electrons go directly from zinc atoms to copper(II) ions. The energy is released as heat. In a **galvanic cell**, the oxidation and the reduction are in separate containers. The electrons can go from one to the other only through a wire, and this flow is an electric current. So chemical energy is changed into electrical energy.

```diagram
view: [0, 10, -0.8, 7]
width: 420
alt: A galvanic cell. A zinc electrode in zinc sulfate solution and a copper electrode in copper sulfate solution are joined by a wire with a voltmeter, and by a salt bridge. Electrons flow in the wire from zinc to copper.
draw:
  - { type: segment, from: [1, 3.6], to: [1, 0.4] }
  - { type: segment, from: [1, 0.4], to: [4, 0.4] }
  - { type: segment, from: [4, 0.4], to: [4, 3.6] }
  - { type: segment, from: [1, 3], to: [4, 3], color: accent }
  - { type: segment, from: [6, 3.6], to: [6, 0.4] }
  - { type: segment, from: [6, 0.4], to: [9, 0.4] }
  - { type: segment, from: [9, 0.4], to: [9, 3.6] }
  - { type: segment, from: [6, 3], to: [9, 3], color: accent }
  - { type: polygon, points: [[1.85, 1], [2.15, 1], [2.15, 4.4], [1.85, 4.4]], fill: true }
  - { type: polygon, points: [[7.85, 1], [8.15, 1], [8.15, 4.4], [7.85, 4.4]], fill: true }
  - { type: segment, from: [3.2, 1.8], to: [3.2, 4.4], color: muted }
  - { type: segment, from: [3.2, 4.4], to: [6.8, 4.4], color: muted }
  - { type: segment, from: [6.8, 4.4], to: [6.8, 1.8], color: muted }
  - { type: segment, from: [3.5, 1.8], to: [3.5, 4.1], color: muted }
  - { type: segment, from: [3.5, 4.1], to: [6.5, 4.1], color: muted }
  - { type: segment, from: [6.5, 4.1], to: [6.5, 1.8], color: muted }
  - { type: segment, from: [3.2, 1.8], to: [3.5, 1.8], color: muted }
  - { type: segment, from: [6.5, 1.8], to: [6.8, 1.8], color: muted }
  - { type: segment, from: [2, 4.4], to: [2, 6] }
  - { type: segment, from: [2, 6], to: [4.5, 6] }
  - { type: segment, from: [5.5, 6], to: [8, 6] }
  - { type: segment, from: [8, 6], to: [8, 4.4] }
  - { type: circle, center: [5, 6], radius: 0.5 }
  - { type: vector, from: [2.4, 5.5], to: [4.2, 5.5], label: 'e^-', side: right }
  - { type: text, at: [5, 6], text: '\text{V}' }
  - { type: text, at: [1, 4.4], text: '\text{Zn } (-)' }
  - { type: text, at: [9, 4.4], text: '\text{Cu } (+)' }
  - { type: text, at: [2.5, -0.2], text: '\mathrm{ZnSO_4(aq)}' }
  - { type: text, at: [7.5, -0.2], text: '\mathrm{CuSO_4(aq)}' }
  - { type: text, at: [5, 4.8], text: '\text{salt bridge}' }
```

**Anode and cathode.** An **electrode** is a conductor through which electrons enter or leave.

- Oxidation happens at the **anode**: $\ce{Zn(s) -> Zn^2+(aq) + 2e-}$. The electrons are left on the metal, so in a galvanic cell the anode is the *negative* electrode. The zinc slowly dissolves.
- Reduction happens at the **cathode**: $\ce{Cu^2+(aq) + 2e- -> Cu(s)}$. The cathode is the *positive* electrode. Copper forms on it, and the blue solution becomes paler.

The half-cell with the lower [electrode potential](/chemistry/learn/chem.redox.electrode-potentials) is the anode.

**Electrons in the wire.** Electrons flow through the **external circuit** from the anode to the cathode. They never travel through the solutions. There, the charge is carried by ions.

**The salt bridge.** At the anode, $\ce{Zn^2+}$ ions enter the solution, so it gains positive charge. At the cathode, $\ce{Cu^2+}$ ions leave the solution, so it is left with extra negative ions. Without a way to balance these charges, the flow of electrons would stop almost at once.

A **salt bridge** contains a solution of a salt, such as potassium nitrate. Its ions balance the charges:

- anions ($\ce{NO3-}$) move toward the *anode*
- cations ($\ce{K+}$) move toward the *cathode*.

So the salt bridge completes the circuit and keeps both solutions neutral. Its ions mustn't react with anything in the half-cells. For example, potassium chloride isn't suitable for a half-cell with $\ce{Ag+}$ ions, because silver chloride would precipitate.

**Electrodes that don't react.** Some half-cells contain no metal, such as $\ce{Fe^3+}$ and $\ce{Fe^2+}$ ions, or a gas. They need a conductor that doesn't react itself: platinum or graphite. Electrons pass through it, but its mass doesn't change.

**A cell diagram.** A complete diagram shows both electrodes and what they are made of, both electrolytes, the wire, the salt bridge and its salt, the labels "anode" and "cathode" with their signs, and the direction in which electrons and ions move.

**Cells in use.** There are three kinds.

| Kind | Example | Feature |
|---|---|---|
| **primary cell** | dry cell | can't be recharged |
| **secondary cell** | lead-acid battery | can be recharged |
| **fuel cell** | hydrogen-oxygen | reactants are supplied all the time |

*Dry cell.* The zinc container is the anode. The electrolyte is a paste of ammonium chloride, and a graphite rod surrounded by manganese(IV) oxide is the cathode.

*Lead-acid battery.* Both electrodes become lead(II) sulfate, a solid, and stay in place. So the reactions can be reversed.

- Anode: $\ce{Pb(s) + SO4^2-(aq) -> PbSO4(s) + 2e-}$
- Cathode: $\ce{PbO2(s) + 4H+(aq) + SO4^2-(aq) + 2e- -> PbSO4(s) + 2H2O(l)}$

*Hydrogen-oxygen fuel cell*, with an acidic electrolyte:

- Anode: $\ce{H2(g) -> 2H+(aq) + 2e-}$
- Cathode: $\ce{O2(g) + 4H+(aq) + 4e- -> 2H2O(l)}$

It runs for as long as the gases are supplied, and its only product is water.

## Method

To describe a galvanic cell from its two half-cells:

1. Look up both electrode potentials. The lower one is the anode (oxidation), and the higher one is the cathode (reduction).
2. Write the two half-equations, with the anode's reversed.
3. Electrons: from the anode to the cathode, through the wire.
4. Ions in the salt bridge: anions to the anode, cations to the cathode.
5. Cell potential: $E^\circ(\text{cathode}) - E^\circ(\text{anode})$.

## Worked examples

### Example 1
A cell contains a magnesium electrode in magnesium nitrate solution, and an iron electrode in iron(II) nitrate solution. Name the anode, and give its sign.

1. The potentials are $-2.36$ V for magnesium and $-0.44$ V for iron.
2. Magnesium has the lower potential, so it is oxidized.
3. Magnesium is the anode, and is negative.

### Example 2
A half-cell of silver in silver nitrate solution is connected to a half-cell of lead in lead(II) nitrate solution, with a salt bridge of potassium nitrate. Write the electrode reactions, and state how the ions in the salt bridge move.

1. Silver ($+0.80$ V) is higher than lead ($-0.13$ V), so lead is the anode.
2. Anode: $\ce{Pb(s) -> Pb^2+(aq) + 2e-}$. Cathode: $\ce{Ag+(aq) + e- -> Ag(s)}$.
3. $\ce{NO3-}$ ions move toward the lead half-cell, where $\ce{Pb^2+}$ ions are produced.
4. $\ce{K+}$ ions move toward the silver half-cell, where $\ce{Ag+}$ ions are used up.

### Example 3
In a cell, bromine water and bromide ions surround a graphite electrode. The other half-cell is tin in tin(II) chloride solution. Explain what happens to the mass of each electrode, and find the standard cell potential.

1. Bromine ($+1.08$ V) is higher than tin ($-0.14$ V), so tin is the anode and graphite is the cathode.
2. $\ce{Sn(s) -> Sn^2+(aq) + 2e-}$: tin atoms leave the electrode as ions, so its mass decreases.
3. $\ce{Br2(aq) + 2e- -> 2Br-(aq)}$: the reactant and the product are both in solution, so the mass of the graphite doesn't change.
4. $E^\circ_\text{cell} = 1.08 - (-0.14) = 1.22$ V

## Watch out
- Electrons flow in the wire, and ions flow in the solutions and the salt bridge. Never draw electrons in the salt bridge.
- The salt bridge doesn't supply electrons. It keeps the charges balanced.
- The anode is defined by oxidation, not by its sign.
