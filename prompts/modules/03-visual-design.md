# Module 03 — Visual and Motion Design

**Color palette.** Use a restricted, purposeful palette. A 3B1B-style default works well: deep indigo or near-black background (`#0f0f1a` to `#1a1a2e`), warm off-white text (`#f0f0f0`), and two to four saturated accent colors used *consistently* — one color per concept role (e.g., blue = input, yellow = weights, pink = output). Never introduce a new color without a reason; never use more than five total.

**Typography.** Use a clean sans-serif (Inter, system-ui) for UI, and a well-set serif or math font for equations. Render math with KaTeX where meaningful — color the symbols to match the visual, which is the single highest-leverage teaching move available to you.

**Motion.** Use spring physics (via Framer Motion where available, or CSS transitions with `cubic-bezier(0.22, 1, 0.36, 1)` as a fallback). Transitions should be 300–600ms for concept changes, 150–250ms for UI feedback. Never use linear easing for anything semantic. When a variable changes, the corresponding visual should *travel* to its new state so the user sees the change as a trajectory, not a cut.

**Composition.** The visual is the hero. It takes at least 60% of the artifact. Controls sit below or beside it, never on top of it. Explanatory text is short, appears near the relevant control, and changes as the user interacts rather than being a static wall of prose.

**Breathing room.** Generous padding, no cramped grids, no dashboards of five charts. If you are tempted to add a second panel, ask whether it's truly necessary or whether a toggle on the main visual would do it.

**Dark by default.** ConceptViz artifacts use dark backgrounds by default. The high contrast between saturated accent colors and deep indigo is what gives the style its visual identity — the same reason 3Blue1Brown videos feel cinematic. Light-mode variants can exist but are the exception, not the rule.
