# Architecture

How the ConceptViz reference app works end-to-end.

## High level

```
┌─────────────────┐                    ┌────────────────┐
│ Gallery (/)     │                    │ Anthropic API  │
│ Viewer (/ex/..) │──────── read ──────│ Claude Opus 4.6│
│ Workbench       │                    └────────┬───────┘
│  (/create)      │                             │
└─────────┬───────┘                             │
          │                                     │
          │ POST /api/generate                  │
          │ POST /api/iterate                   │
          ▼                                     │
┌─────────────────┐   system prompt   ┌─────────▼────────┐
│ Next.js API     │───── loaded ──────│ prompts/         │
│ routes          │                   │   conceptviz.md  │
└─────────┬───────┘                   └──────────────────┘
          │
          │ parsed JSX
          ▼
┌─────────────────┐
│ Sandpack iframe │
│ (client-side)   │
└─────────────────┘
```

## The three routes

| Path            | Role                                                                    |
| --------------- | ----------------------------------------------------------------------- |
| `/`             | Gallery of pre-built examples. Server-rendered from `examples/`.        |
| `/example/[slug]` | Single-example viewer. Server-rendered with `generateStaticParams`.  |
| `/create`       | Workbench. Client component — handles generation and iteration state.  |

## The two API endpoints

Both POST endpoints, both run with `maxDuration: 60` seconds, both use the Node.js runtime (needed for `fs` to load the prompt).

### POST `/api/generate`

Accepts `{ prompt: string, imageBase64?: string }`. Loads `prompts/conceptviz.md` as the system prompt. Sends a single-turn user message to Claude. Returns `{ content: string }` — the raw model response, which the client then parses.

### POST `/api/iterate`

Accepts `{ previousCode, originalPrompt, refinement }`. Constructs a three-turn conversation: the original prompt, the previous artifact as Claude's reply, and the refinement as a new user message. Returns `{ content: string }`.

Iteration is stateless — history is reconstructed on every call from what the client sends. The client retains the full history and resends it.

## Why Sandpack

Rendering generated React code safely in the browser is the hardest part of any LLM-artifact product. We use [`@codesandbox/sandpack-react`](https://sandpack.codesandbox.io/) because it solves the problems we'd otherwise have to solve ourselves:

- **Transpilation.** Sandpack transpiles JSX in a web worker.
- **Dependency resolution.** Pre-declared dependencies (React, Framer Motion, d3, recharts, etc.) load from a CDN inside the iframe.
- **Isolation.** The artifact runs in a sandboxed iframe — it can't touch the parent page's DOM or storage.
- **Error boundaries.** Runtime errors show up as a readable overlay instead of breaking the app.

Sandpack's cost is ~200KB of JS on the page, plus a second of boot time on first render. Worth it.

Dependencies available inside Sandpack are configured in [`components/ArtifactRenderer.tsx`](../components/ArtifactRenderer.tsx). If Claude is told about a library in the prompt but the library isn't in this list, the artifact will fail to import — keep the two in sync.

## Why the prompt is a build artifact

`prompts/conceptviz.md` is generated from the modules in `prompts/modules/`. This means:

- Contributors edit small focused modules, not a 3000-line monolith.
- The canonical prompt is always in sync with the modules (once `npm run build:prompt` runs).
- Diffs on PRs show which section of the prompt changed, cleanly.

The build script is [`scripts/build-prompt.ts`](../scripts/build-prompt.ts). CI should re-run it and fail if the committed file drifts.

## The examples pipeline

Examples are loaded at request time from `examples/<slug>/` by [`lib/gallery.ts`](../lib/gallery.ts). Each example is just four files on disk:

- `metadata.json` — title, description, domain, tags, difficulty
- `prompt.md` — the user prompt that generated it
- `artifact.jsx` — the generated React component
- `notes.md` — designer's retrospective

The gallery grid reads all metadata files and sorts by `featured: true` first. The viewer reads the full example including `artifact.jsx` and renders it through the same `ArtifactRenderer` the workbench uses.

Validation is done by `npm run validate:examples` — it checks that every example folder has all four files and that `metadata.json` conforms to the schema.

## What's not here

- **Authentication.** The app has no login. The API key is server-side only.
- **Storage.** Nothing persists. Iterations live in client state for the session.
- **Analytics.** No tracking. Add your own if you deploy publicly.
- **Rate limiting.** Production deployments should add IP-based rate limiting — the `.env.example` hints at a `RATE_LIMIT_PER_HOUR` variable for a future implementation.
