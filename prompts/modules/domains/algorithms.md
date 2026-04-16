# Domain Playbook — Algorithms

Animate the data structure itself. The data structure *is* the explanation.

## The pattern

- **Sorting algorithms** — bars of varying heights that swap, with the current pair of compared elements highlighted. Speed slider and step-by-step mode.
- **BFS / DFS** — a grid or graph with a wavefront expanding outward, coloring nodes as they're discovered.
- **Dynamic programming** — a table filling in cell by cell, with arrows showing which earlier cells each new cell depends on.
- **k-means** — points on a plane, with centroids as larger markers. Each click advances one iteration: assign points to clusters, then move centroids to cluster means. Watch them converge.
- **Dijkstra / A\*** — a grid with a start, a goal, and obstacles. The frontier expands; the path lights up when found. Let the user place obstacles.
- **Newton's method** — a function curve with a tangent line at the current guess, slicing down to find the next guess. Each click takes one step.

## Use click-to-step

Algorithms are taught best when the user controls the pace. Autoplay is a nice-to-have, but the *primary* interaction should be "click to advance one step." The user should be able to pause, inspect, back up, and inspect again.

Show the current line of pseudocode highlighted as each step executes. The loop between `what the code says` and `what just happened on screen` is where algorithmic intuition forms.

## Worked sketch: k-means clustering

- Open with scattered data points on a 2D plane, roughly in three blobs but with some overlap.
- Three centroids placed at random, drawn as larger outlined markers.
- Two buttons: "Assign points" (colors each point by its nearest centroid) and "Move centroids" (shifts each centroid to the mean of its cluster). Clicking alternately walks through the algorithm.
- A step counter and a "reset with new random centroids" button so the user can see how initialization affects the outcome.
- Pseudocode sidebar: two lines, alternately highlighted as the user clicks.
- Preset: "Bad initialization" — places all three centroids in the same corner so the user can watch them sort themselves out (or fail to).
- Closing sentence: "k-means is just two rules, repeated: points go to the nearest centroid, centroids go to the middle of their points."

## Anti-patterns to avoid

- Do not autoplay without pause. The user needs to *think* between steps.
- Do not skip the pseudocode. The mapping from code to motion is the teaching.
- Do not hide the failure cases. Show the user where the algorithm gets stuck, initializes badly, or finds a local optimum.
