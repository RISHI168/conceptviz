# Getting Started

Run the ConceptViz reference app locally in under 3 minutes.

## Prerequisites

- Node.js 20 or later
- An Anthropic API key — get one at [console.anthropic.com](https://console.anthropic.com/)

## Setup

```bash
# Clone and install
git clone https://github.com/your-org/conceptviz.git
cd conceptviz
npm install

# Configure your API key
cp .env.example .env.local
# Edit .env.local and paste your key after ANTHROPIC_API_KEY=

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What you should see

- **Landing page** — the gallery of pre-built examples. Click any card to play with a working artifact.
- **Create page** (`/create`) — paste a concept, optionally upload an image, and generate a new artifact. Use the refinement panel below any generated artifact to iterate.

## Common issues

**"ANTHROPIC_API_KEY is not configured."** — Your `.env.local` file is missing or the key isn't set. Restart `npm run dev` after editing `.env.local`.

**Artifacts render blank.** — Sandpack takes a second to boot on first load. If it stays blank, check the browser console; most errors are the generated code referencing a library that isn't in the Sandpack dependency list (see `components/ArtifactRenderer.tsx`).

**Slow generation.** — Generation calls Claude Opus 4.6 and typically takes 20–40 seconds for a rich artifact. This is normal. You can switch to a faster model by setting `ANTHROPIC_MODEL=claude-sonnet-4-6` in `.env.local`, at some cost to artifact quality.

## Deploying

The app deploys to Vercel with zero configuration:

```bash
npx vercel
```

Set `ANTHROPIC_API_KEY` as an environment variable in the Vercel dashboard. `vercel.json` is already configured with the right function timeouts.

## Using the prompt without the app

If you just want the prompt, see [`prompts/README.md`](../prompts/README.md) — you can copy `prompts/conceptviz.md` into a Claude Project and skip this app entirely.
