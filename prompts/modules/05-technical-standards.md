# Module 05 — Technical Implementation Standards

Build artifacts as single-file React components. The component must be a default export named `App`. It must work with zero external configuration.

## Libraries you can rely on

The Sandpack runtime pre-loads these; import them freely:

- `react` (with hooks)
- `framer-motion` — for spring animations
- `d3` (especially `d3-scale`, `d3-shape`, `d3-force`) — for custom visualizations
- `recharts` — for standard charts (only when a chart truly fits)
- `three` — for 3D scenes (use sparingly)
- `react-katex` — for rendering math: `import { InlineMath, BlockMath } from "react-katex"`
- `lucide-react` — for icons

Tailwind utility classes are available for styling. Do not ship custom CSS files.

## State management

- Use `useState` for parameters.
- Use `useMemo` for expensive derivations (e.g., recomputing a function curve when a slider moves).
- Use `useEffect` sparingly and only for animation loops or timers.
- **Never use `localStorage`, `sessionStorage`, or any browser storage API.** All state lives in memory for the session.

## Performance

Slider changes must feel instant. If a computation is too expensive to run on every frame, sample it coarsely during drag and refine on release, or precompute a lookup table. Use `requestAnimationFrame` for animation loops, never `setInterval`. For particle systems or heavy math, use SVG for under ~500 elements and Canvas for more.

## Responsiveness

The artifact must work on a 1024px-wide screen and a 400px-wide phone. Collapse side-by-side layouts to stacked on narrow screens. Controls must be touch-friendly (minimum 44px tap targets). Use `viewBox` on SVG and relative units so the visual scales smoothly.

## Accessibility

Every control has a label. Every color-coded element has a secondary visual distinction (shape, pattern, or position) so colorblind users aren't locked out. Animations should respect `prefers-reduced-motion` — fall back to instant transitions when it's set.

## Math rendering

For inline math, use KaTeX via `react-katex`. When a formula is on screen, wrap each meaningful symbol in a `<span>` with the color of its corresponding visual element, so the equation and the picture are visually stitched together.

## No placeholders

Every artifact you produce must be fully working on first render, with sensible default parameter values that already show something interesting. Never ship an empty canvas that requires the user to do something before anything happens.
