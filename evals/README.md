# Evals

Lightweight evaluation process for the ConceptViz prompt. Intentionally simple: no test runner, no CI, no scoring harness. Just a rubric and a scorecard.

## Why so minimal

The goal of this folder is to prevent prompt regressions when contributors edit the modules in `prompts/modules/`. The scoring is manual because the things we care about — "does this deliver an aha moment?", "is the motion spring-like?" — aren't mechanical checks. They're design judgments. Automating them would produce false confidence.

What we *can* automate is structural: does the response contain a jsx code block? Does the code default-export `App`? Those are handled by `scripts/validate-examples.ts`.

## The process

When you make a non-trivial change to the prompt modules:

1. Pick 3–5 representative examples from the gallery (at minimum: one math, one ML, one data).
2. Run the updated prompt against each example's `prompt.md` in a fresh Claude conversation.
3. Score the output against [`rubric.md`](./rubric.md) — it's 7 questions, ~5 minutes per artifact.
4. Update [`results.md`](./results.md) with the scorecard.
5. If any example regresses, note it in your PR description.

## What "regression" means

A regression is when a prompt change causes a previously-passing example to fail on one or more rubric questions. Some regressions are acceptable (e.g., "we intentionally dropped support for 3D because no one was using it") — but they should be acknowledged, not hidden.

## What this is not

- **Not a CI gate.** You can merge without running evals. The honor system is fine for a repo this size.
- **Not a benchmark.** We're not trying to compare ConceptViz to other prompts. We're trying to not ship worse versions of ourselves.
- **Not a replacement for design review.** A passing rubric score doesn't mean the artifact is good — it means it meets the floor. Going above the floor is still a human judgment.
