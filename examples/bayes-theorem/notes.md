# Designer's notes

The dot grid is the teaching move. Instead of showing an abstract formula, we show the literal population — all 1000 people, each a dot, colored and ringed by their disease/test status. Users instantly see the thing that the formula only abstracts: most of the yellow rings are on healthy dots, not sick ones.

The "Very rare disease" preset is the aha. With a base rate of 0.1% and a 95% specific test, the probability of actually being sick given a positive test drops below 2%. Most people refuse to believe it until they count the rings in the grid.

The big percentage at the top updates as the user drags any slider. It's the single most important number on screen, so it gets display-font treatment.

Things to try refining: animate the dot reorganization as sliders change (currently they just redraw), add a pseudo-Bayes equation panel with color-matched terms, or add a "flip the test result" toggle to show the negative predictive value too.
