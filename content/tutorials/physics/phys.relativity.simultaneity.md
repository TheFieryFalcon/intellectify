---
skill: phys.relativity.simultaneity
status: draft
terms:
  - term: event
    definition: Something that happens at one place and at one moment, such as a flash or a door closing.
  - term: simultaneous
    definition: Happening at the same time, as measured in a certain frame of reference.
  - term: thought experiment
    definition: An experiment that is worked out in the mind, not carried out, to see what follows from a theory.
---
## Key ideas

**Events.** An **event** is something that happens at one place and at one moment: a lamp flashes, a door closes, light reaches a wall. Two events are **simultaneous** in a [frame of reference](/physics/learn/phys.relativity.postulates) if they happen at the same time, measured in that frame.

**Seeing isn't the same as happening.** Light takes time to reach you. If you see two flashes at the same moment, they may have happened at different times, at different distances. An observer works out when an event *happened* by subtracting the time that the light needed:

$$t_{\text{happened} } = t_{\text{seen} } - \frac{\text{distance} }{c}$$

Everything below is about when the events happened, after this correction. It isn't a trick of the light.

**A lamp in the middle of a train.** This is a **thought experiment**: we work out what the two postulates say. A train car moves to the right at a very high, constant speed. A lamp exactly in the middle flashes once. Light travels to the back wall and to the front wall.

*For a passenger,* the car is at rest. The light has the same distance to go in both directions, at the same speed $c$. So it reaches both walls at the same time. The two arrivals are simultaneous.

*For a person on the platform,* the lamp flashes, and then the car keeps moving. The back wall moves *toward* the light, and the front wall moves *away* from it. By the second postulate, the light still travels at $c$ in both directions. It isn't faster to the front because the lamp is moving. So the light has a shorter way to the back wall, and it gets there **first**.

```diagram
view: [-4.4, 4.8, -4.3, 2.5]
width: 420
alt: Two pictures of a train car seen from the platform. In the top one, a lamp in the middle flashes. In the bottom one, the car has moved to the right. The light on the left has just reached the back wall, and the light on the right hasn't reached the front wall yet.
draw:
  - { type: polygon, points: [[-3, 0.6], [3, 0.6], [3, 2.1], [-3, 2.1]] }
  - { type: point, at: [0, 1.35], label: '\text{lamp}' }
  - { type: vector, from: [3.2, 1.35], to: [4.2, 1.35], label: 'v' }
  - { type: polygon, points: [[-2, -2.4], [4, -2.4], [4, -0.9], [-2, -0.9]] }
  - { type: segment, from: [0, 1.35], to: [0, -3.2], dashed: true, color: muted }
  - { type: vector, from: [0, -1.65], to: [-2, -1.65] }
  - { type: vector, from: [0, -1.65], to: [2, -1.65] }
  - { type: text, at: [0, -3.8], text: '\text{where the lamp flashed}' }
```

**Both are right.** The two arrivals are simultaneous for the passenger, and not for the person on the platform. By the first postulate, no inertial frame is better than another, so neither is mistaken. *Simultaneous* has no meaning until you say in which frame. This is the **relativity of simultaneity**.

**Lightning at both ends.** Now lightning strikes both ends of a moving train. For a person on the platform, halfway between the two marks on the ground, the strikes are simultaneous. A passenger sits in the middle of the train.

Seen from the platform, the passenger moves toward the light from the front and away from the light from the back. So the light from the front reaches the passenger first. That is an event at one place, so everyone agrees on it.

But for the passenger, the train is at rest. Both flashes traveled half of the length of the train, at the same speed $c$. If the front one arrived first, it must have *happened* first. For the passenger, the lightning struck the **front** first.

**A rule to remember.** If two events are simultaneous in one frame, then for an observer who moves relative to that frame, the one that happens *first* is the one at the end toward which the observer is moving.

For the lamp, the arrivals are simultaneous on the train. For the train, the platform moves backward, so for a person on it the event at the back is first.

**What everyone agrees on.**

- *Two events at the same place and the same time.* If two flashes meet at your eye, they meet there in every frame.
- *Cause and effect.* If one event causes another, a signal went from the first to the second, no faster than light. Then the first comes first in every frame. A window never breaks before the ball is thrown.

Only events that are at different places, and too close in time for light to get from one to the other, can change their order.

**Why we never notice.** At the speed of a real train, the difference in time is far less than a billionth of a second.

## Method

1. Name the two events, and the two frames.
2. Start in the frame where you know the timing. Use $c$ for all light.
3. Go to the other frame. Ask which end moves toward the light, and which one moves away.
4. The light that has the shorter way arrives first. Say in which frame your conclusion holds.

## Worked examples

### Example 1
An observer sees two flashes at the same moment. One came from 300 m away and the other from 900 m away. Find which one happened first, and by how much, in the frame of the observer.

1. The light needed $\dfrac{300}{3.00 \times 10^8} = 1.00 \times 10^{-6}$ s and $\dfrac{900}{3.00 \times 10^8} = 3.00 \times 10^{-6}$ s.
2. The flash 900 m away happened first, $2.00 \times 10^{-6}$ s earlier.

### Example 2
A spacecraft moves past a planet at a constant high velocity. A lamp in the middle of the spacecraft flashes, and the light opens a door at each end. Compare the openings in the frame of the crew and in the frame of the planet.

1. For the crew, the spacecraft is at rest. The light travels the same distance to each door at $c$, so the doors open simultaneously.
2. For an observer on the planet, the rear door moves toward the light and the front door moves away from it. The light travels at $c$ both ways.
3. The light has a shorter way to the rear door, so the rear door opens first in this frame.

### Example 3
A car of a train moves at $0.500c$. Measured from the platform, it is 24.0 m long. A lamp in its middle flashes. Find how long the light takes to reach each end, in the frame of the platform.

1. Each end is 12.0 m from the lamp at the moment of the flash.
2. *Back:* in a time $t$, the light goes $ct$ to the left and the wall comes $0.500ct$ to the right. They meet when $ct + 0.500ct = 12.0$, so $t = \dfrac{12.0}{1.500 \times 3.00 \times 10^8} = 2.67 \times 10^{-8}$ s.
3. *Front:* the light must catch up with the wall, $ct - 0.500ct = 12.0$, so $t = \dfrac{12.0}{0.500 \times 3.00 \times 10^8} = 8.00 \times 10^{-8}$ s.

## Watch out
- The disagreement isn't caused by light needing time to reach the eyes. It is still there after the correction.
- Don't say that one observer is right and the other is fooled. Each is right in their own frame.
