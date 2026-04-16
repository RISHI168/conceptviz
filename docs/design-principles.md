# Design Principles

A deeper look at the aesthetic and pedagogical influences that shape ConceptViz. If you're extending the prompt or adding a domain playbook, start here.

## The two north stars

**3Blue1Brown (Grant Sanderson).** Mathematical animation as intuition-building. Color as semantic information. Motion that *is* the math rather than decorating it. A vector rotating on screen is the rotation. A curve morphing is the transformation.

**Cleo Abram.** Explanatory video journalism that refuses to be dumb. The voice is warm and curious, not lecturing. Technical terms appear *after* the viewer has already seen the phenomenon they name. Every piece ends with a "so what" that points at the real world.

ConceptViz artifacts sit at the intersection: 3B1B's visual discipline, Abram's voice.

## Why dark mode by default

The high-contrast pairing of saturated accent colors against a deep indigo background is what gives this style its visual identity. A blue vector on near-black reads with cinematic clarity; the same vector on white looks like a textbook. Every 3B1B video you've ever watched made this choice, and it's not arbitrary.

Light-mode variants can exist, but they're the exception. The default is dark.

## Why one concept, one artifact

The temptation with any visualization tool is to build dashboards — five charts, eight sliders, three tabs. This is the opposite of what we want.

A single concept rendered with care beats five related concepts gone shallow. If a prompt says "explain calculus," the right answer is not to build a calculus tour. It's to ask what the single load-bearing idea is — probably the derivative as instantaneous slope — and build the cleanest possible window into that one idea.

The user can ask for more. We don't preempt them.

## Why the user must be able to drag

The difference between reading about a concept and understanding it is the difference between being told and being shown. The difference between being shown and *owning* it is the difference between watching and doing.

A slider is the smallest unit of doing. A drag handle on the visual itself is a bigger one. Click-to-step through an algorithm is another. Every artifact must have at least one — because without it, we've shipped a video with extra steps.

## Why color-linked equations are the single highest-leverage move

When a user sees `y = mx + b` and is asked to understand what `m` does, they're being asked to do two translations: symbol → concept, concept → visual. Color-linking collapses this to one step: the symbol `m` and the slope of the line are *literally the same color*, so the user sees them as the same thing.

This is worth more than any amount of explanation prose. It's the single most valuable pattern in the ConceptViz toolkit, and it's the first thing to add when an artifact feels weak.

## Why motion is meaning, not decoration

A parameter change should cause the visual to *travel* to its new state, not snap. The traveling is the teaching. A smooth transition shows the user that the new state is causally related to the old one — the same vector, rotated; the same curve, stretched. A jump cut shows them two unrelated pictures.

Use spring physics (Framer Motion or `cubic-bezier(0.22, 1, 0.36, 1)`). 300–600ms for concept changes, 150–250ms for UI feedback. Never linear easing for anything semantic.

## Why we let the user break the model

In machine learning especially, intuition forms at failure modes. A gradient descent demo where the learning rate is bounded to "safe" values teaches nothing — the whole point is that a learning rate can be too high. A softmax demo where temperature can't go above 1 never shows the model becoming unhinged.

Expose the parameters that make the model fail. Let the user crank them. Failure is the teacher.

## The aha moment is the product

Before writing a line of code, identify the exact moment of insight the visual must deliver. Work backwards from there: what does the user need to see, drag, or compare for that moment to land?

For gradient descent, the aha is watching the ball explode when the learning rate is too high. For Bayes, it's counting the false positives in a rare-disease scenario and realizing most positive tests are wrong. For Fourier, it's watching a square wave snap into place as harmonics stack up.

If the artifact delivers the aha, it succeeds. If it's beautiful and interactive but fails to deliver, it fails. The test isn't "did I build something impressive" — it's "did the user learn the thing."

## What this approach won't give you

- **Comprehensive curricula.** ConceptViz builds single-concept explainers, not courses.
- **Precise notation.** We lead with intuition; formal definitions are secondary.
- **Publication-ready figures.** These are teaching artifacts, not paper figures. They prioritize accessibility over precision.

These are tradeoffs, not weaknesses. A tool optimized for everything is optimized for nothing.
