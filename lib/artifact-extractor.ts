export type ParsedArtifact = {
  intro: string;
  code: string;
  outro: string;
};

/**
 * Parses Claude's response into its three parts:
 *   - intro: the one-sentence lead-in before the code block
 *   - code:  the React component itself
 *   - outro: the trailing "try this first" sentences
 *
 * Robust to several code-fence variants (```jsx, ```tsx, ```javascript, ```).
 * Falls back to treating the whole response as code if no fence is found.
 */
export function extractArtifact(response: string): ParsedArtifact {
  const fenceMatch = response.match(
    /```(?:jsx|tsx|javascript|js|react)?\s*\n([\s\S]*?)\n```/
  );

  if (!fenceMatch) {
    return { intro: "", code: response.trim(), outro: "" };
  }

  const code = fenceMatch[1].trim();
  const before = response.slice(0, fenceMatch.index ?? 0).trim();
  const after = response
    .slice((fenceMatch.index ?? 0) + fenceMatch[0].length)
    .trim();

  return {
    intro: before,
    code,
    outro: after,
  };
}
