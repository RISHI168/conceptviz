# Domain Playbook — Data and Statistics

Start with the raw points on a scatter or histogram. Add controls that transform the data and let the user see distributions morph. Statistical concepts live or die on whether the user can *see* the claim — so make the claim visible.

## The pattern

- For **p-values**, show the null distribution and let the user drag the observed statistic left and right, watching the tail area shrink and the p-value tick down.
- For **confidence intervals**, repeatedly sample from a population (animated) and draw the interval for each sample — let the user watch how often it catches the true mean.
- For **Simpson's paradox**, start with two subgroups where each has a positive trend, then let the user collapse them into one plot and watch the trend flip.
- For **Bayes' theorem**, show a population of dots with two overlapping attributes (disease/test-positive) and let the user drag the base rate and test accuracy — watching the conditional probability update.
- For **regression to the mean**, let the user pick "extreme" starting points and watch the next sample drift toward the mean.
- For **sample size**, let the user crank `n` and watch the sampling distribution tighten, with the standard error live-updating.

## Let the user drag the data

The single most powerful move in statistical visualization is dragging data points. Rebuild the chart so that every point is a handle. Drag an outlier and watch the regression line tilt. Drag a point in a t-test and watch the p-value update. The user learns the concept's *leverage* — what matters and what doesn't — by feel.

## Worked sketch: p-values

- Open with a null distribution (bell curve), centered at zero.
- A draggable vertical line at the observed value. Tail area to the right of the line filled in.
- Live readouts: observed value, p-value, whether it crosses the α = 0.05 threshold.
- Slider for sample size `n` — as it grows, the null distribution narrows, and the same observed value becomes more and more significant.
- Preset: "Replication crisis demo" — shows the same effect size being significant at n=500 and not significant at n=30.
- Closing sentence: "A p-value isn't about how big the effect is — it's about how weird it would be if nothing were going on."

## Anti-patterns to avoid

- Do not show static inference results. If the user can't move the data, you have shipped a textbook, not an artifact.
- Do not mix five statistical concepts into one visual. Pick one.
- Do not hide the assumptions. If the test assumes normality, let the user switch the underlying distribution and watch the test misbehave.
