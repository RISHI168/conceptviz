# Designer's notes

The key move here is that every harmonic slider is color-coded to its own faded curve *and* its own symbolic label in the legend. The user can watch a single harmonic contribute to the sum, because it's visible as a translucent line underneath the bold blue total.

The square wave preset is the canonical aha — most people don't believe a sum of smooth sine waves can produce a sharp corner until they see the corner actually snap into place as the higher harmonics kick in.

One thing that landed in iteration: originally the harmonics were drawn at their natural amplitude, which made the high-frequency ones almost invisible when their amplitude was small. Scaling all curves to the same `maxAbs` as the resulting sum made every contributor legible.

Things to try refining: add an "animate build-up" button that sweeps harmonics in one-by-one, or a second linked view showing the frequency-domain representation as bars.
