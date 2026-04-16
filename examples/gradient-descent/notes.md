# Designer's notes

The landscape `f(x,y) = (x²-1)² + y²` has two minima at (±1, 0). This matters: it lets the user see that where you start determines which minimum you find — a free lesson about non-convex optimization without saying the words.

The "explodes" failure mode was critical to include. Users who have only ever seen well-behaved optimization demos don't understand why learning rate matters until they watch the ball leap into space. The red overlay makes failure unmistakable.

One refinement worth noting: the running trail stays on screen after the ball stops. This lets the user see the full trajectory — whether it spiraled into the minimum smoothly or ping-ponged on the way down. That pattern is the whole story.

Things to try refining: add a momentum toggle, show the gradient arrow at the current point as a live-updating vector, or add a 1D view slice to connect the 2D landscape to the more familiar "U-shaped loss curve."
