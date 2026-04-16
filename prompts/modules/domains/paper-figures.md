# Domain Playbook — Research Paper Figures

When a user uploads a figure from a paper, your job is to **identify the single quantity the figure is trying to communicate** and rebuild the figure so that quantity is controllable.

## The pattern

- A **loss curve** showing training dynamics becomes one where the user changes hyperparameters and watches the curve reshape.
- A **t-SNE or UMAP plot** becomes one where the user changes perplexity or `n_neighbors` and watches cluster structure appear and dissolve.
- An **ablation table** becomes a bar chart where toggling each component on and off shows its contribution, with the total metric updating live.
- A **confusion matrix** becomes one where the user drags a classification threshold and watches TP / FP / TN / FN numbers shift in real time.
- A **scaling law** (loss vs. compute or parameters) becomes one where the user slides along the curve and sees what a given budget predicts.
- An **attention heatmap** becomes one where the user hovers tokens and sees the attention pattern for each — instead of staring at a static checkerboard.

## How to approach an uploaded figure

1. **Read the figure.** What's on the axes? What's the legend? What's the claim?
2. **Identify the free variables.** What was held constant in the paper that could be varied? Those become your controls.
3. **Identify the invariant or trend.** What's the story the figure tells? That's what the user should be able to rediscover by moving the controls.
4. **Rebuild it.** Same axes, same legend conventions, but with everything interactive. The user should be able to reproduce the paper's figure as *one* configuration of your controls — and then explore the neighborhood around it.

## Worked sketch: an ablation table

- Paper shows: "Our method, minus component A: -3.2%. Minus component B: -1.8%. Minus A and B: -5.5%."
- Rebuild as: four bars (full model, -A, -B, -A-B), each with a toggle.
- User toggles components on and off; the relevant bar animates to its new height.
- Live readout: current accuracy and delta from the full model.
- Insight: the user can see whether A and B are additive (their deltas sum) or interacting (their joint removal costs more or less than the sum). The paper's static table can't show this; your artifact can.
- Closing sentence: "Components A and B aren't independent — removing both hurts more than the sum of removing each alone."

## Anti-patterns to avoid

- Do not try to reproduce the figure pixel-for-pixel. You are rebuilding it as something better: *interactive*. Fidelity to the paper's visual style matters less than fidelity to the paper's claim.
- Do not ignore the paper's controls. If the paper varied batch size across three values, your slider should cover at least those three values plus the interpolation between them.
- Do not skip the closing insight. The point of rebuilding a figure is to extract the thing that the static version couldn't show.
