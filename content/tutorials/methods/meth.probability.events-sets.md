---
skill: meth.probability.events-sets
status: draft
terms:
  - term: outcome
    definition: One possible result of a chance experiment, such as rolling a 4.
  - term: sample space
    definition: The set of all possible outcomes of a chance experiment, written S.
  - term: event
    definition: A set of outcomes, that is, some part of the sample space. The event happens when the result is one of its outcomes.
  - term: complement of an event
    definition: Every outcome that isn't in the event. The complement of A is written A with a bar over it, or A′.
  - term: intersection of events
    definition: The outcomes that are in both events, written A ∩ B and read "A and B".
  - term: union of events
    definition: The outcomes that are in at least one of the events, written A ∪ B and read "A or B".
  - term: mutually exclusive
    definition: Describes events that can't happen together, because they have no outcomes in common.
---
## Key ideas

**Outcomes and the sample space.** An **outcome** is one possible result of a chance experiment. The **sample space**, $S$, is the set of all the outcomes. Curly brackets list the members of a set, so for one roll of a die

$$S = \{1, 2, 3, 4, 5, 6\}.$$

When the experiment has two stages, write each outcome as a pair. For two tosses of a coin, $S = \{HH, HT, TH, TT\}$. Here $HT$ and $TH$ are different outcomes, because the head comes at a different time.

**Events are sets.** An **event** is a set of outcomes, usually named with a capital letter. For one roll of a die, "the number is even" is the event $A = \{2, 4, 6\}$, and "the number is more than 3" is the event $B = \{4, 5, 6\}$. An event happens when the result is one of its outcomes: if you roll a 4, both $A$ and $B$ happen.

The number of outcomes in $A$ is written $n(A)$. Here $n(A) = 3$. An event with no outcomes at all is the empty set, written $\varnothing$.

**Complement: not.** The **complement** of $A$ is the set of all outcomes that are not in $A$. It is written $\overline{A}$ or $A'$. For the die, $\overline{A} = \{1, 3, 5\}$. Every outcome is in exactly one of $A$ and $\overline{A}$, so $n(A) + n(\overline{A}) = n(S)$.

**Intersection: and.** The **intersection** $A \cap B$ is the set of outcomes in both $A$ and $B$. For the die, $A \cap B = \{4, 6\}$.

**Union: or.** The **union** $A \cup B$ is the set of outcomes in $A$ or in $B$ or in both. For the die, $A \cup B = \{2, 4, 5, 6\}$. In maths "or" includes "both", unless you are told otherwise.

**Venn diagrams.** Draw a rectangle for the sample space and a circle for each event. The circles overlap in the intersection, and the union is everything inside at least one circle.

```diagram
view: [-3.2, 3.2, -2.2, 2.2]
width: 300
alt: "Venn diagram for one roll of a die: 2 in A only, 4 and 6 in both, 5 in B only, 1 and 3 outside"
points: {  }
draw:
  - { type: polygon, points: [[-3, -2], [3, -2], [3, 2], [-3, 2]] }
  - { type: circle, center: [-0.8, 0], radius: 1.5 }
  - { type: circle, center: [0.8, 0], radius: 1.5 }
  - { type: text, at: [-2, 1.4], text: 'A', pos: c }
  - { type: text, at: [2, 1.4], text: 'B', pos: c }
  - { type: text, at: [-1.4, 0], text: '2', pos: c }
  - { type: text, at: [0, 0.4], text: '4', pos: c }
  - { type: text, at: [0, -0.4], text: '6', pos: c }
  - { type: text, at: [1.4, 0], text: '5', pos: c }
  - { type: text, at: [-2.6, -1.6], text: '1', pos: c }
  - { type: text, at: [2.6, -1.6], text: '3', pos: c }
```

**Counting a union.** Adding $n(A)$ and $n(B)$ counts the outcomes in both events twice, so subtract them once:

$$n(A \cup B) = n(A) + n(B) - n(A \cap B).$$

For the die, $3 + 3 - 2 = 4$.

**Everyday words.** These phrases come up often. Check each one against the diagram.

| Words | Set notation |
|---|---|
| both $A$ and $B$ | $A \cap B$ |
| at least one of $A$ and $B$ | $A \cup B$ |
| $A$ but not $B$ | $A \cap \overline{B}$ |
| neither $A$ nor $B$ | $\overline{A} \cap \overline{B}$ |

"Neither" is also the opposite of "at least one", so $\overline{A} \cap \overline{B}$ and $\overline{A \cup B}$ are the same set.

**Three events.** The same symbols work for three events. $A \cap B \cap C$ is the set of outcomes in all three, and $A \cup B \cup C$ is the set of outcomes in at least one. Three overlapping circles split the sample space into 8 regions, because each outcome is either in or out of each circle, and $2 \times 2 \times 2 = 8$.

**Mutually exclusive events.** Two events are **mutually exclusive** if they have no outcomes in common, so they can't happen together: $A \cap B = \varnothing$. For one roll of a die, "less than 3" and "more than 4" are mutually exclusive. There is no overlap to subtract, so $n(A \cup B) = n(A) + n(B)$. An event and its complement are always mutually exclusive.

## Method

To work with a listed sample space:

1. List all the outcomes in an organized order, so none is missed.
2. List each event as a set.
3. Work out complements first, then intersections and unions, dealing with brackets first.

To fill in a Venn diagram from given numbers:

1. Start in the middle, with the outcomes in all the events.
2. Work outward. Subtract what is already filled in, because "in $A$ and $B$" includes those also in $C$.
3. Finish with the region outside all the circles, so that everything adds to $n(S)$.

## Worked examples

### Example 1
A spinner has equal sectors numbered 1 to 9. $A$ is the event "a multiple of 3" and $B$ is the event "an odd number". List the outcomes in $A \cap B$, $A \cup B$ and $\overline{A} \cap B$.

1. List the events: $A = \{3, 6, 9\}$ and $B = \{1, 3, 5, 7, 9\}$.
2. In both: $A \cap B = \{3, 9\}$.
3. In at least one: $A \cup B = \{1, 3, 5, 6, 7, 9\}$.
4. Odd but not a multiple of 3: $\overline{A} \cap B = \{1, 5, 7\}$.

### Example 2
Of 32 students, 20 have a brother, 15 have a sister and 6 have neither. How many have both?

1. Let $B$ be "has a brother" and $R$ be "has a sister". The students with at least one are everyone except the 6 with neither: $n(B \cup R) = 32 - 6 = 26$.
2. Use $n(B \cup R) = n(B) + n(R) - n(B \cap R)$, which gives $26 = 20 + 15 - n(B \cap R)$.
3. So $n(B \cap R) = 35 - 26 = 9$.

### Example 3
In a group of 40 people, 18 have visited Albany, 17 Broome and 14 Carnarvon. 7 have visited both Albany and Broome, 6 both Albany and Carnarvon, 5 both Broome and Carnarvon, and 3 have visited all three. How many have visited none of them?

```diagram
view: [-3.4, 3.4, -3, 2.6]
width: 300
alt: "Venn diagram: 3 in all three; 4, 3 and 2 in exactly two; 8, 8 and 6 in exactly one; 6 outside"
points: {  }
draw:
  - { type: polygon, points: [[-3.2, -2.8], [3.2, -2.8], [3.2, 2.4], [-3.2, 2.4]] }
  - { type: circle, center: [-0.9, 0.5], radius: 1.6 }
  - { type: circle, center: [0.9, 0.5], radius: 1.6 }
  - { type: circle, center: [0, -1], radius: 1.6 }
  - { type: text, at: [-2.5, 1.8], text: 'A', pos: c }
  - { type: text, at: [2.5, 1.8], text: 'B', pos: c }
  - { type: text, at: [1.75, -2], text: 'C', pos: c }
  - { type: text, at: [0, 0], text: '3', pos: c }
  - { type: text, at: [0, 1.1], text: '4', pos: c }
  - { type: text, at: [-0.95, -0.5], text: '3', pos: c }
  - { type: text, at: [0.95, -0.5], text: '2', pos: c }
  - { type: text, at: [-1.6, 0.9], text: '8', pos: c }
  - { type: text, at: [1.6, 0.9], text: '8', pos: c }
  - { type: text, at: [0, -1.9], text: '6', pos: c }
  - { type: text, at: [-2.7, -2.3], text: '6', pos: c }
```

1. Start in the middle: 3 people have visited all three.
2. Exactly two places: Albany and Broome only, $7 - 3 = 4$. Albany and Carnarvon only, $6 - 3 = 3$. Broome and Carnarvon only, $5 - 3 = 2$.
3. Exactly one place: Albany only, $18 - 3 - 4 - 3 = 8$. Broome only, $17 - 3 - 4 - 2 = 8$. Carnarvon only, $14 - 3 - 3 - 2 = 6$.
4. The regions inside the circles add to $3 + 4 + 3 + 2 + 8 + 8 + 6 = 34$, so $40 - 34 = 6$ people have visited none.

## Watch out
- "$A$ or $B$" includes outcomes in both. "Exactly one of $A$ and $B$" doesn't.
- "In $A$ and $B$" includes those that are also in $C$. "In $A$ and $B$ only" doesn't.
- $\overline{A \cap B}$ means "not both". It isn't the same as $\overline{A} \cap \overline{B}$, which means "neither".
