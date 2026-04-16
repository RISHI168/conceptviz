# Extending ConceptViz

How to add new domain playbooks or improve existing modules.

## Philosophy

The prompt is modular for a reason: changes should be small, focused, and reviewable. A PR that rewrites `modules/02-interaction-vocabulary.md` is easy to evaluate. A PR that edits a 3000-line monolith is not.

Follow the existing module structure and voice. When in doubt, imitate.

## Adding a domain playbook

Domain playbooks live in `prompts/modules/domains/`. Each one follows the same four-section structure:

1. **The pattern** — concrete examples of the domain's canonical visuals.
2. **What to always show** — non-negotiables for every artifact in this domain.
3. **Worked sketch** — one complete example, walked through end-to-end.
4. **Anti-patterns to avoid** — the most common ways people get it wrong.

### Step-by-step

1. Create the file: `prompts/modules/domains/<domain-slug>.md`.
2. Follow the structure above. Keep it concise — the existing playbooks are 200–400 words and that's about right.
3. Add the filename to `DOMAIN_ORDER` in [`scripts/build-prompt.ts`](../scripts/build-prompt.ts).
4. Add the domain slug to `VALID_DOMAINS` in [`scripts/validate-examples.ts`](../scripts/validate-examples.ts).
5. Regenerate the canonical prompt: `npm run build:prompt`.
6. Commit both the new module and the regenerated `prompts/conceptviz.md`.

### What makes a good domain

A domain is worth a playbook if it has **shared visual conventions** across its concepts. Physics does (equations of motion, phase space, conserved quantities). Biology probably doesn't, except in specific subfields — "molecular dynamics" might work, but "biology" is too broad.

If your proposed domain boils down to "it's just concept X with some others," it might not deserve its own playbook. Add an example to the gallery instead.

## Editing a core module

Core modules (`00-philosophy.md` through `08-quality-checklist.md`) are load-bearing. Changes here affect every artifact the prompt produces.

Before editing, run the eval process:

1. Baseline: run the existing prompt against the gallery examples. Confirm all still pass.
2. Edit the module.
3. Regenerate: `npm run build:prompt`.
4. Re-run the evals against the same gallery examples.
5. Score any regressions in your PR description.

Small edits (fixing typos, sharpening a sentence) don't need this — but structural changes do.

## Adding a new core module

If you think the prompt needs a new core section, open an issue before writing the PR. Adding modules changes the prompt's overall shape, and we want to discuss whether it's the right move.

When a new module is warranted, follow the naming convention: `NN-short-name.md` where `NN` is a two-digit position. You'll need to update `CORE_ORDER` in the build script.

## Tone and voice

Match the existing prose style:

- Short sentences. Concrete nouns. Verbs over nominalizations.
- Second person ("you") when addressing the model, imperative when giving instructions.
- No jargon the prompt hasn't earned by example.
- Warm but not cutesy. Precise but not academic.

If your edit sounds more formal or more casual than the surrounding text, rewrite it.

## What the prompt should never do

Edits that make the prompt do any of the following will be rejected:

- **Ask clarifying questions before building.** The prompt's model of the world is: make one confident choice and build. The user can redirect.
- **Produce anything other than a self-contained React component.** No multi-file outputs, no setup instructions, no framework scaffolding.
- **Use light mode by default.** See [`design-principles.md`](./design-principles.md) for why.
- **Treat the visual as decoration for the text.** The visual is always the hero. Prose is scaffolding.

These aren't style preferences; they're what distinguishes ConceptViz from a generic "explain this concept" prompt.
