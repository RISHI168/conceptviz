# Prompt Engineering Notes

A retrospective on why the ConceptViz prompt is structured the way it is. Useful for anyone building similar "transform X into interactive Y" prompts.

## The core insight

The hardest problem in a prompt like this isn't getting the model to generate *working* React code — modern Claude does that reliably. The hard problem is getting it to generate **the right kind** of React code: artifacts that teach, not dashboards that display.

A generic "build me a visualization of X" prompt tends to produce: three charts in a grid, five sliders that don't do much, static labels everywhere, linear easing or no animation, and a monochrome equation sitting next to a picture it isn't connected to. These artifacts aren't *broken*. They're just not pedagogically alive.

Everything in the ConceptViz prompt is aimed at shifting the model away from dashboard mode and toward explanation mode. The modules are organized by where that shift needs to happen.

## Why the philosophy section is so long

The first module is ~300 words of pure philosophy — five principles, no technical content. This is load-bearing.

Models trained on the internet have seen thousands of technical visualizations and absorbed an average of what "explaining a concept with a chart" looks like. That average is dashboard mode. The only way to pull the model away from the average is to give it a sharply different specification of what "good" looks like.

The five principles do that work. *"Motion is meaning, not decoration"* is specifically there to counter the model's tendency to throw in gratuitous animations. *"The user is the animator"* is specifically there to counter the tendency to build static figures with minimal interaction. Each principle is a push against a known failure mode.

## Why the interaction vocabulary is explicit

Module 02 lists six specific interaction patterns — sliders, drag handles, scrub bars, toggles, hover-to-reveal, click-to-step — with a one-sentence rationale for each.

Left to its own devices, the model produces sliders and only sliders. The vocabulary section exists to expand the model's working set. "Drag handles on the visual itself" is explicitly named because models don't reach for it naturally; once named, they do.

This is a general pattern: **if you want the model to consider option X, you have to name X.** Listing the options it already reaches for is fine, but the value comes from listing the ones it doesn't.

## Why the response format is so constrained

Module 07 is unusually prescriptive: one sentence of intro, one code block, two or three sentences of outro, nothing else.

This exists because Claude's default behavior when asked to explain something is to explain thoroughly — paragraphs of context, lists of caveats, offers to produce variations. All of that is excellent prose and *terrible* for this product. The whole point of ConceptViz is that the explanation is the artifact; the prose should be minimal.

The tight response format constraint is what makes the app's UX possible. If Claude produced a multi-paragraph essay wrapping the code block, the parser in `lib/artifact-extractor.ts` would still work, but the rendered output would look like a blog post. The constraint is doing product-shaping work.

## Why "make one confident choice" instead of asking questions

Module 01 explicitly tells Claude not to ask clarifying questions when the input is ambiguous.

This is counter to a lot of standard prompt engineering advice, which recommends that models ask for clarification when requests are unclear. For ConceptViz, that advice is wrong. A user who says "explain backprop" doesn't want to answer five questions about what level of detail they want — they want an artifact. If the artifact isn't right, the iteration UI exists to fix it. Iteration is cheaper than upfront specification.

Prompts for agentic or high-stakes work should probably ask questions. Prompts for exploratory, iterative work should just build.

## Why the quality checklist is seven questions

Module 08 ends the prompt with a self-review checklist. Seven questions isn't magic — it's the smallest set that covers the main failure modes without being so long the model skims.

The checklist exists because models are better at recognizing good work than producing it the first time. Adding an explicit self-review step catches regressions the generation pass wouldn't notice.

The checklist is also the single source of truth for the eval rubric (`evals/rubric.md`), which is by design. If we change the checklist, we change the eval criteria, which means we re-score the gallery. Keeping these in sync is cheaper than maintaining two lists.

## Why domain playbooks instead of one generic playbook

Early versions of this prompt had a single "how to build an explainer" section. It didn't work well because physics explainers, ML explainers, and statistics explainers have genuinely different canonical moves.

Physics explainers benefit from conserved-quantity readouts. ML explainers benefit from exposed failure modes. Statistics explainers benefit from draggable data points. These aren't interchangeable — a physics artifact with draggable data points isn't physics, and an ML artifact with a conserved-quantity readout isn't ML.

Breaking these into domain playbooks lets each one develop its own specific guidance without polluting the others.

## What we got wrong and fixed

**Too many interaction options.** An early draft listed ~12 interaction patterns. The model tried to use all of them in every artifact, producing over-cluttered output. We cut to six.

**Light-mode as an option.** An early draft said the artifact "could be light or dark." The model mostly picked light. The dark-by-default constraint was one of the biggest quality lifts we made.

**Prose examples of good openings.** An early draft had three paragraph-long examples of "how a good opening reads." The model imitated them too literally, producing artifacts that sounded like the examples. Removing them and replacing with voice principles worked better.

**Per-domain response formats.** An early draft had different output structures for different domains. This produced inconsistency that hurt the gallery's coherence. Unified response format was the right call.

## What we're still not sure about

**How much voice guidance is too much.** Module 06 is voice-heavy. It works, but it's plausible that a tighter voice section plus better few-shot examples elsewhere would outperform.

**Whether the quality checklist should be seven questions or three.** Seven feels comprehensive but may be too many — we've occasionally seen the model score itself passing on all seven while producing mediocre output. Three sharper questions might catch more problems.

**Whether to add an eighth "fail fast" escape hatch.** Right now the prompt insists on producing an artifact no matter what. A few users have asked for something like "if the concept genuinely requires a pre-requisite, say so and refuse to build." We haven't added this because it's hard to distinguish "genuinely too complex" from "model is being lazy."

These are open. PRs welcome.
