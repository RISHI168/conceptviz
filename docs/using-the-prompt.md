# Using the ConceptViz Prompt Standalone

You don't need this repo's web app to use ConceptViz. The prompt is the product; the app is a demonstration loop around it.

## In a Claude Project

1. Go to [claude.ai](https://claude.ai) and create a new Project.
2. Copy the entire contents of [`prompts/conceptviz.md`](../prompts/conceptviz.md).
3. Paste into the Project's **Custom Instructions** field.
4. Start a new chat in the Project.
5. Describe any technical concept, upload a paper figure, or paste an equation.

Claude will respond with a complete, self-contained React artifact. Because the Claude.ai interface renders React artifacts natively, the artifact is interactive right there in the chat — no additional setup needed.

## In the Anthropic API

If you're building your own product, use the prompt as a system message:

```typescript
import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "fs";

const client = new Anthropic();
const systemPrompt = readFileSync("./conceptviz.md", "utf-8");

const response = await client.messages.create({
  model: "claude-opus-4-7",
  max_tokens: 8000,
  system: systemPrompt,
  messages: [
    { role: "user", content: "Explain the Fourier transform" }
  ],
});
```

The response's text will contain a single ```jsx code block — extract it, render it in Sandpack (or your own sandbox), and you've reproduced the core loop this repo implements.

See [`app/api/generate/route.ts`](../app/api/generate/route.ts) and [`lib/artifact-extractor.ts`](../lib/artifact-extractor.ts) for the reference implementation.

## Iterating

The prompt is designed for iteration. If the first artifact isn't quite right, say something like:

> Make the slider affect color too
> Add a second linked view showing the frequency domain
> Switch the preset so the default state shows the chaotic case

Claude preserves what's working and changes only what you asked. This is why the create page in this repo has a refinement panel as a first-class UI element.

## What the prompt will not do

- It will not produce slide decks or static infographics.
- It will not produce long explanatory prose outside of the artifact itself.
- It will not wrap the React code in setup instructions or framework scaffolding — it produces a single self-contained component.

These are intentional constraints. If you need a different output shape, you want a different prompt.
