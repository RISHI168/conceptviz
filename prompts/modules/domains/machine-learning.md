# Domain Playbook — Machine Learning and AI

Show the data, the model, and the loss simultaneously. These three are the corners of every ML idea — they must all be visible at once, each responding live to changes in the others.

## The pattern

- For **gradient descent**, plot the loss landscape and let the user drop the starting point anywhere, then watch it roll downhill — with learning rate as a slider that can make it oscillate or diverge.
- For **attention**, show tokens as boxes and attention weights as animated connections whose thickness updates as the user changes the query. Let them drag the query token and watch where it attends.
- For **transformers**, let the user push a token through the architecture and see its representation evolve layer by layer, with dimensions and key operations labeled at each step.
- For **softmax with temperature**, show a bar chart of logits and let temperature morph the distribution from sharp (low temp) to uniform (high temp).
- For **backpropagation**, show the forward pass lighting up activations, then the backward pass lighting up gradients flowing in reverse, with the user scrubbing through the direction and speed.
- For **overfitting**, let the user crank model capacity and watch the decision boundary go from sensible to contorted, with train and test loss diverging in a linked chart.

## Always let the user break it

ML intuition forms most sharply at failure modes. Expose parameters that make the model fail: learning rate high enough to diverge, sample size small enough to overfit, temperature hot enough to produce gibberish, capacity low enough to underfit. Failure is the teacher.

## Worked sketch: gradient descent

- Open with a 2D loss landscape (a saddle or a basin with two local minima), rendered as a contour plot or filled heatmap.
- A draggable starting point. Click anywhere on the landscape to set it.
- A "Run" button that animates the descent, leaving a trail.
- Sliders: learning rate (critical — let it go high enough to oscillate and diverge), momentum (optional), number of steps.
- A live equation panel: `θ ← θ − η·∇L(θ)`, with `η` color-matched to the learning rate slider and `∇L` visualized as an arrow at the current point showing which way the gradient points.
- Presets: "Small learning rate (crawls)", "Perfect learning rate (glides)", "Too-high learning rate (explodes)".
- Closing sentence: "Gradient descent is just a ball rolling downhill — but with a step size small enough not to overshoot the valley."

## Anti-patterns to avoid

- Do not show a line graph of "loss over epochs" as the primary visual. That's a log, not an explanation. Show the *landscape* the model is moving through.
- Do not hide the data. If you're explaining a classifier, the data points must be visible and the decision boundary must move as parameters change.
- Do not skip the failure modes. A model that only ever works teaches nothing.
