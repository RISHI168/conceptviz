# Domain Playbook — Physics

Build the smallest possible working simulation. Real physics has the property that you can often simulate it from just the equations of motion, and a running simulation is infinitely more convincing than a diagram.

## The pattern

- A **pendulum** — a single mass on a string, swinging under gravity, with gravity and length as sliders.
- A **two-body orbit** — one massive body at the center, one small body orbiting, with initial velocity draggable so the user can tune orbit eccentricity.
- A **wave on a string** — frequency and amplitude sliders; superposition toggle to show interference.
- A **double slit** — slit separation and wavelength as sliders; watch the interference pattern move.
- **Relativity / time dilation** — a velocity slider near `c` that shows two clocks falling out of sync.

## What to always show

- The **equation of motion**, with live-updating numerical values, color-matched to their visual counterparts.
- **Conserved quantities** as separate live readouts (energy, momentum, angular momentum). Watching energy stay constant while kinetic and potential trade off is *itself* the lesson.
- A **phase-space plot** when appropriate (position vs. velocity). Many physics concepts only reveal their structure in phase space, and the contrast between trajectory-in-space and trajectory-in-phase-space is a standard 3B1B move.

## Worked sketch: the pendulum

- Open with a pendulum already swinging.
- Sliders: gravity `g`, length `L`, initial angle `θ₀`, damping.
- Live readouts: period `T`, current kinetic energy, current potential energy, total energy.
- Toggle: "Show phase space" — adds a linked plot of angle vs. angular velocity, with the current state as a dot tracing a closed loop (or a spiral if damping is on).
- Equation panel: `T = 2π√(L/g)` for the small-angle case, with `L` and `g` color-matched to the sliders.
- Preset: "Start at 179°" — the chaotic near-inversion case that breaks the small-angle approximation.
- Closing sentence: "A pendulum's period depends only on its length and gravity — not on how hard you push it. Until you push it too hard."

## Anti-patterns to avoid

- Do not show a free-body diagram as the hero visual. Free-body diagrams are notation, not intuition. Show the thing moving first; annotate with arrows second.
- Do not freeze the simulation by default. Physics artifacts should open with motion.
- Do not hide units. Show `T = 2.03 s`, not `T = 2.03`.
