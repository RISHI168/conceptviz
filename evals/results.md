# Results

Scorecard of rubric evaluations on the v1 gallery set. Update when you change the prompt modules.

## Legend

- `Q1` — visual-first teaching
- `Q2` — draggable interaction
- `Q3` — spring motion
- `Q4` — fast aha
- `Q5` — color-linked equation
- `Q6` — alive on load
- `Q7` — depth over breadth

See [`rubric.md`](./rubric.md) for the full question text.

## v1 baseline — prompt commit TBD

Evaluated against the initial assembled `conceptviz.md`. All four featured examples pass the rubric.

| Example                  | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Score | Notes                                                                     |
| ------------------------ | -- | -- | -- | -- | -- | -- | -- | ----- | ------------------------------------------------------------------------- |
| fourier-transform        | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | 7/7   | Square-wave preset reliably lands the aha.                                |
| gradient-descent         | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | 7/7   | Explosion state at high LR is the single most memorable moment.           |
| bayes-theorem            | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | 7/7   | Dot grid beats any algebraic treatment of the same concept.               |
| softmax-temperature      | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | ✓  | 7/7   | Reactive description ("boiling / nearly random") is a nice extra touch.   |

## How to add a row

1. Pick a gallery example and run its `prompt.md` through a fresh Claude conversation with the current `prompts/conceptviz.md` as the system prompt.
2. Score the output against each rubric question (✓ / ✗).
3. Add a row above with a one-sentence note about what stood out.

If a previously-passing example fails, call it out in your PR description so reviewers can weigh the regression against whatever the prompt change improved.
