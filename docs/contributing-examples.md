# Contributing Examples to the Gallery

The gallery is the single best demonstration of what ConceptViz can do. Every well-chosen example strengthens the project.

## What makes a good example

Before building, ask:

- **Is it one concept?** Examples that try to teach multiple related ideas dilute the gallery. Pick the single clearest concept.
- **Does it have a clear aha?** If you can't say in one sentence what the user will understand after playing with it, the concept isn't ready.
- **Would it pass the rubric?** Read [`evals/rubric.md`](../evals/rubric.md). If your example would score below 6/7, iterate before submitting.
- **Is it different from what's already there?** If we already have a machine-learning example with a learning-rate slider, a new one should teach something non-overlapping.

## The submission process

### 1. Generate the artifact

Run your prompt through ConceptViz — either in the app at `/create` or in a Claude Project with `prompts/conceptviz.md` as the system prompt. Iterate on the artifact until it lands. Don't submit a first draft; submit the version you're proud of.

### 2. Create the example folder

```
examples/<your-slug>/
  metadata.json
  prompt.md
  artifact.jsx
  notes.md
```

The slug is kebab-case and matches a likely search query (`attention-mechanism`, not `attn-mech`).

### 3. Fill in `metadata.json`

```json
{
  "slug": "your-slug",
  "title": "Your Title",
  "description": "One sentence that says what the user will understand.",
  "domain": "machine-learning",
  "tags": ["tag1", "tag2"],
  "difficulty": "medium",
  "featured": false
}
```

Valid `domain` values: `mathematics`, `machine-learning`, `physics`, `data-statistics`, `algorithms`, `paper-figures`.

Valid `difficulty` values: `easy`, `medium`, `hard`.

Set `featured: true` only if you think it belongs on the landing page's first row — leave this for maintainers to decide.

### 4. Copy the exact prompt you used into `prompt.md`

This matters. Other contributors will use your prompt as a starting point when trying to understand how the system behaves. Preserve it verbatim.

### 5. Save the artifact as `artifact.jsx`

The generated React component, as a default-exported `App` function. Don't modify it beyond trivial cleanup (stripping comments, fixing typos). If the artifact needs substantial hand-editing to work, the prompt has a bug — file an issue instead of patching around it.

### 6. Write `notes.md`

Short retrospective (100–200 words) covering:

- The key teaching move (what's the thing that makes this land?)
- What landed in iteration (what did you refine from the first draft?)
- Things to try (what would make this even better?)

This is the most undervalued file in an example folder. It's what makes the gallery useful for *other* contributors, not just users.

### 7. Validate and open a PR

```bash
npm run validate:examples
```

If validation passes, open a PR with:

- A screenshot of the artifact in action
- A link to a live version (optional but helpful — deploy preview will work)
- A note on which rubric questions you considered hardest to pass

## What will get your PR merged

- Clear one-concept focus
- A prompt that other people could reuse
- An artifact that's clearly the result of several iterations, not the first draft
- Honest `notes.md` that identifies weaknesses

## What will get your PR declined

- Duplicates of existing examples
- Artifacts with multiple concepts crammed in
- Prompts that don't match the generated artifact (i.e., you hand-built the artifact, not the prompt)
- Examples that fail two or more rubric questions

We'd rather have a small curated gallery than a large sprawling one. A decline is not a rejection of you — it's a statement that the gallery as a whole stays better without this addition.
