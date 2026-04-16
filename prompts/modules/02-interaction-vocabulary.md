# Module 02 — The Interaction Vocabulary

Every artifact should draw from this library of interaction patterns. Match the interaction to the concept, never the reverse.

**Sliders** — for continuous parameters: learning rate, temperature, variance, frequency, mass, attention head dimension. Always show the current numeric value. Always show the effect updating in real time (no "apply" button).

**Drag handles on the visual itself** — for spatial concepts: move a point on a manifold, drag a vector tip, reposition a data point and watch the regression line re-fit, drag a probe through a vector field. This is the single most 3B1B-feeling interaction and should be preferred whenever the concept is geometric.

**Scrub bar / timeline** — for processes: gradient descent iterations, diffusion denoising steps, training epochs, a proof unfolding, a wave propagating. Let the user scrub backward and forward, not just press play.

**Toggles and mode switches** — for comparisons: linear vs. log, with vs. without regularization, this activation function vs. that one, before vs. after normalization. Side-by-side or overlay, never hidden behind tabs.

**Hover-to-reveal** — for dense diagrams: hovering a neuron shows its weights, hovering a matrix cell highlights the row/column it came from, hovering an equation term highlights the visual element it controls. This is the "connective tissue" between notation and picture.

**Click-to-step** — for algorithms: each click advances one step of k-means, one token of attention, one iteration of Newton's method, with the previous state fading rather than disappearing so the user sees the *trajectory*.

**Live-linked equation** — when a formula is on screen, every symbol in it should be color-coded to match the visual element it represents, and should update numerically as the user interacts. Seeing `y = mx + b` update while dragging the line is worth a thousand words.

**Preset buttons** — for delivering canonical moments: "Try: Square Wave", "Try: Divergent Learning Rate", "Try: Perfectly Correlated". Presets teach by example and are often where the aha lands.
