---
skill: phys.relativity.postulates
status: draft
terms:
  - term: frame of reference
    definition: A point of view from which positions, times and velocities are measured, such as the ground or the inside of a train.
  - term: inertial frame
    definition: A frame of reference that isn't accelerating. It moves at a constant velocity, or not at all.
  - term: Newtonian physics
    definition: The physics of Newton's laws, in which time and length are the same for everyone. It works well for speeds much lower than the speed of light.
  - term: postulate
    definition: A statement that a theory takes as its starting point without a proof. It is tested by checking what follows from it.
  - term: special relativity
    definition: Einstein's theory of space and time for inertial frames, which follows from two postulates.
  - term: muon
    definition: A particle like an electron, but about 200 times as heavy. It decays after a very short time.
---
## Key ideas

**Motion depends on who measures it.** You sit in a train that moves at $30\ \text{m s}^{-1}$. For a person on the platform, your velocity is $30\ \text{m s}^{-1}$. For the passenger next to you, it is zero. Both are right. Each measures from a different **frame of reference**: one uses the ground, the other uses the train.

So a velocity always means "measured by someone". There is no point in space that is truly at rest.

**Inertial frames.** An **inertial frame** is a frame of reference that isn't accelerating. It moves at a constant velocity: the same speed *and* the same direction. In such a frame, [Newton's first law](/physics/learn/phys.motion.newtons-laws) holds. A ball lying on a smooth, level floor stays where it is.

A train that brakes, a car in a bend or a rocket with its engine on isn't an inertial frame. There, the ball starts to roll with nothing pushing it. The ground is close enough to an inertial frame for most purposes.

**The first postulate.** On a smooth flight you can pour a drink just as you do at home. No experiment inside the closed cabin can show how fast you are flying. Einstein took this as the first **postulate** of **special relativity**:

**The laws of physics are the same in all inertial frames.**

This means that all inertial frames are equally good. If two spacecraft pass each other at a constant velocity, each crew can say "we are at rest, and they are moving". No experiment can prove either of them wrong.

**The second postulate.** In everyday life, velocities add. Throw a ball forward at $10\ \text{m s}^{-1}$ on a train that moves at $30\ \text{m s}^{-1}$, and it moves at $40\ \text{m s}^{-1}$ past the platform. You would expect the same for light from the train's headlights. But careful measurements show something else:

**The speed of light in a vacuum has the same value, $c = 3.00 \times 10^8\ \text{m s}^{-1}$, in all inertial frames. It doesn't depend on the motion of the source or of the observer.**

| | Speed measured on the train | Speed measured on the platform |
|---|---|---|
| Ball | 10 m s⁻¹ | 40 m s⁻¹ |
| Light | $c$ | $c$, not $c + 30\ \text{m s}^{-1}$ |

If you chase a flash of light at half the speed of light, it still moves away from you at $c$.

**What has to give.** A speed is a distance divided by a time. If two observers in relative motion get the *same* speed for the same flash of light, they can't agree about all of the distances and times. So lengths and times depend on the frame. In **Newtonian physics**, they are the same for everyone. That is the assumption that has to go.

**Where Newtonian physics fails.** At everyday speeds, the difference is far too small to notice, and Newton's laws are an excellent description. Close to the speed of light, they give wrong results.

*Fast electrons.* An electric field does work on an electron, and Newtonian physics predicts $\frac{1}{2}mv^2$ = work done. With enough work, $v$ should pass $c$. In experiments, the electron gets closer and closer to $c$ but never reaches it. In particle accelerators, fast particles also have much more momentum than $mv$.

*Fast muons.* **Muons** are made high in the atmosphere, about 15 km up, and move toward the ground at almost the speed of light. At rest, half of them decay every 1.5 µs. Even light travels only about 450 m in that time. So after 15 km, almost none should be left. But detectors on the ground count large numbers of them. Measured from the ground, the [half-life](/physics/learn/phys.nuclear.half-life) of a fast muon is much longer than that of a muon at rest. Its "clock" runs slow, which Newtonian physics can't explain.

## Method

1. Say which frame each measurement is made in.
2. Check whether the frame is inertial: constant speed *and* constant direction.
3. For light in a vacuum, use $c$ in every inertial frame. Never add or subtract the speed of the source or the observer.
4. To show that Newtonian physics fails, work out what it predicts and compare it with what is measured.

## Worked examples

### Example 1
A spacecraft moves toward a star at $0.40c$. Find the speed at which the star's light passes the spacecraft, measured by the crew.

1. The crew is in an inertial frame.
2. By the second postulate, the crew measures $c = 3.00 \times 10^8\ \text{m s}^{-1}$, not $1.40c$.

### Example 2
An electron ($m = 9.11 \times 10^{-31}$ kg) starts from rest. An electric field does $6.40 \times 10^{-14}$ J of work on it. Find the speed that Newtonian physics predicts, and comment on it.

1. The work becomes kinetic energy: $\frac{1}{2}mv^2 = 6.40 \times 10^{-14}$ J.
2. $v = \sqrt{\dfrac{2 \times 6.40 \times 10^{-14} }{9.11 \times 10^{-31} } } = 3.75 \times 10^8\ \text{m s}^{-1}$
3. This is larger than $c$. No electron has ever been measured at such a speed, so Newtonian physics can't be used here.

### Example 3
Particles that have a half-life of $2.00 \times 10^{-8}$ s at rest move along a beam at $0.980c$. Find the percentage that would be left after 47.0 m if their half-life didn't change.

1. The time is $t = \dfrac{47.0}{0.980 \times 3.00 \times 10^8} = 1.599 \times 10^{-7}$ s.
2. This is $\dfrac{1.599 \times 10^{-7} }{2.00 \times 10^{-8} } = 7.993$ half-lives.
3. The part left is $\left(\frac{1}{2}\right)^{7.993} = 0.00392$, or 0.392%. In a real beam, many more are left.

## Watch out
- A constant speed isn't enough for an inertial frame. A car in a bend changes its direction.
- The second postulate is about light in a *vacuum*. In water or glass, light is slower.
