# Designer's notes

The move here is using real candidate tokens with meaningful logits, not abstract `x1, x2, x3`. "photosynthesized" is included specifically so users can watch it rise from nearly zero probability at low temperature to comparable-to-sensible at high temperature. That's the whole lesson — temperature makes the model willing to pick improbable things.

The descriptive label next to the temperature value ("cold — strong favorite", "boiling — nearly random") is reactive copy: it changes as the slider moves. This is a pedagogical pattern worth repeating in other artifacts — the chrome around the control teaches along with the control.

The color-coded token labels match the bar fills, which match the symbol colors in the formula below. Three points of reinforcement for the same concept-to-visual mapping.

Things to try refining: add a "sample" button that actually picks a token stochastically from the distribution (showing that even at T=1, you'll usually get "jumped" but occasionally something else), or overlay the original logit values as a faint backdrop so users see what the raw scores were.
