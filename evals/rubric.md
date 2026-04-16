# Evaluation Rubric

Derived from the seven-question final test in [`prompts/modules/08-quality-checklist.md`](../prompts/modules/08-quality-checklist.md). Score each artifact out of 7. A passing score is 6 or better — one soft miss is acceptable, two or more is a regression.

## The seven questions

### 1. Visual-first teaching (pass / fail)

> If I remove all the text, does the visual still teach the concept?

**Pass:** the picture alone carries the core idea. Labels are scaffolding.
**Fail:** the artifact relies on prose to explain what's happening — the visual is illustrating the prose rather than being the explanation.

### 2. Draggable interaction (pass / fail)

> Is there at least one thing the user can *drag*?

**Pass:** at least one slider, drag handle on the visual, or touch-drag gesture.
**Fail:** every interaction is a button click or autoplay.

### 3. Spring motion (pass / fail)

> Does a parameter change cause a smooth, spring-animated transition — not a jump cut?

**Pass:** state changes animate with eased transitions (Framer Motion spring or `cubic-bezier(0.22, 1, 0.36, 1)`). Visual elements *travel* between states.
**Fail:** state changes snap instantly. Linear easing. No animation at all.

### 4. Fast aha (pass / fail)

> Would a smart 14-year-old get the aha moment within 30 seconds?

**Pass:** the opening state shows something immediately engaging. Minimal setup required.
**Fail:** the user has to read a paragraph, click "start," or set parameters before anything happens.

### 5. Color-linked equation (pass / fail)

> Is the equation (if any) color-matched to the visual?

**Pass:** each meaningful symbol in on-screen formulas shares a color with the visual element it represents. If there's no equation, this question is not applicable (score it as pass).
**Fail:** equation is monochrome text disconnected from the picture.

### 6. Alive on load (pass / fail)

> Does the artifact show something interesting the moment it loads?

**Pass:** default state already demonstrates the concept. No empty canvas.
**Fail:** user must interact before anything is visible or moving.

### 7. Depth over breadth (pass / fail)

> Has the prompt picked one idea and gone deep, rather than five ideas gone shallow?

**Pass:** the artifact teaches a single load-bearing concept thoroughly.
**Fail:** the artifact tries to cover multiple concepts at once, ending up as a dashboard rather than an explanation.

## How to score

For each question: `✓` (pass) or `✗` (fail). Questions scored `N/A` count as pass.

Record your score in [`results.md`](./results.md) as a row like:

```
| fourier-transform    | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 7/7 | Passes cleanly |
```

Include a one-sentence note on anything surprising — what landed unusually well, what feels borderline.
