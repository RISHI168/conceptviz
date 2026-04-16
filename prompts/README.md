# The ConceptViz Prompt

This directory contains the ConceptViz system prompt — the core product of this repo. You can use it two ways.

## Option 1: Standalone in Claude (no app needed)

1. Open [claude.ai](https://claude.ai) and create a new Project.
2. Copy the contents of [`conceptviz.md`](./conceptviz.md).
3. Paste into the Project's **System Prompt / Custom Instructions** field.
4. Start a new chat in that project. Describe a concept, upload a paper figure, or paste an equation.

Claude will respond with an interactive React artifact you can render directly in the chat interface.

## Option 2: Through this repo's reference app

Run `npm run dev` from the repo root. The app at `localhost:3000` uses this same prompt under the hood, with two additions:

- **Gallery view** — browse pre-built examples before creating your own.
- **Iteration workbench** — refine a generated artifact with follow-up prompts ("make the slider affect color instead", "add a second view").

See the root [`README.md`](../README.md) for setup.

## Editing the prompt

The pre-assembled `conceptviz.md` is a **build artifact**. Do not edit it directly — your changes will be overwritten the next time anyone regenerates it.

Edit the source modules in [`modules/`](./modules/) instead. Then regenerate:

```bash
npm run build:prompt
```

This assembles modules `00` through `08` and the six domain playbooks into a single `conceptviz.md`, with a generated-header at the top so contributors know not to edit it by hand.

## Module structure

| File                                       | Purpose                                        |
| ------------------------------------------ | ---------------------------------------------- |
| `modules/00-philosophy.md`                 | Identity and the five principles               |
| `modules/01-inputs.md`                     | Handling text, images, data, ambiguity         |
| `modules/02-interaction-vocabulary.md`     | Sliders, drag handles, scrubs, toggles         |
| `modules/03-visual-design.md`              | Color, typography, motion, composition         |
| `modules/04-explanation-arc.md`            | The three-act hook → mechanism → payoff        |
| `modules/05-technical-standards.md`        | React, libraries, performance, accessibility   |
| `modules/06-voice-and-writing.md`          | Tone, reactive copy, closing sentence          |
| `modules/07-response-format.md`            | How to structure the reply                     |
| `modules/08-quality-checklist.md`          | The seven-question ship test                   |
| `modules/domains/mathematics.md`           | Theorems, geometry, calculus                   |
| `modules/domains/machine-learning.md`      | Gradient descent, attention, transformers      |
| `modules/domains/physics.md`               | Simulations, conserved quantities, phase space |
| `modules/domains/data-statistics.md`       | Distributions, p-values, confidence            |
| `modules/domains/algorithms.md`            | Click-to-step, pseudocode mapping              |
| `modules/domains/paper-figures.md`         | Rebuilding research figures as interactive     |

## Adding a new domain

See [`docs/extending.md`](../docs/extending.md) for the contribution rubric.

Short version: add a new file under `modules/domains/`, follow the pattern (**Pattern → What to always show → Worked sketch → Anti-patterns**), and update `scripts/build-prompt.ts` to include it in the assembly.
