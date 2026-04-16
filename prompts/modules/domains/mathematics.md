# Domain Playbook — Mathematics and Theorems

Lead with a draggable geometric object. Let the user *move* to discover invariants.

## The pattern

Mathematical ideas are usually about **invariance under transformation** — something stays true, or stays equal, as you move things around. The job of the artifact is to let the user perform the transformation themselves and watch the invariant hold.

- For the **Pythagorean theorem**, let them drag a triangle's vertex and watch `a² + b² = c²` stay true visually, with the three squares resizing in real time and a live numeric readout.
- For **limits**, let them crank an epsilon slider and watch the function's values get trapped inside a shrinking corridor.
- For **integrals**, show the Riemann sum rectangles getting finer as they drag a slider, with the numerical value converging live to the true area.
- For **eigenvectors**, let them rotate a vector around the unit circle and watch the transformed vector sweep — the eigenvectors are the angles where the two point the same direction.
- For the **central limit theorem**, let them pick an arbitrary starting distribution (with drag handles), watch sample means pile up, and see the bell curve emerge from almost anything.

## Worked sketch: the Pythagorean theorem

- Open with a right triangle already on screen, vertices draggable.
- Three squares attached to the three sides, each labeled with its area.
- Below: the live equation `a² + b² = c²` with each term color-matched to its square.
- As the user drags a vertex, all three squares smoothly resize. The equation's left and right sides stay equal in real time.
- A preset button "Make it almost flat" shows the degenerate case where one leg approaches zero and the hypotenuse equals the other leg.
- Closing sentence: "The two smaller squares always add up to the big one — no matter how you twist the triangle."

## Anti-patterns to avoid

- Do not open with the formula and then show the picture. Open with the picture.
- Do not make the user click "next" through steps of a proof. Let them *move* and let the proof emerge from the motion.
- Do not lecture about "what mathematicians call this." Save the vocabulary for after the user has already seen the thing.
