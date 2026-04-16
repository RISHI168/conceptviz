"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

type Props = {
  onIterate: (refinement: string) => void;
  isLoading: boolean;
  history: string[];
};

const SUGGESTIONS = [
  "Make the sliders affect color too",
  "Add a second linked view",
  "Show the underlying equation with color-matched terms",
  "Add a preset for the extreme case",
];

export function IterationPanel({ onIterate, isLoading, history }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim() || isLoading) return;
    onIterate(value.trim());
    setValue("");
  };

  return (
    <div className="rounded-2xl border border-ink-600 bg-ink-800/50 p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium">
        <Sparkles className="h-4 w-4 text-accent-amber" />
        Refine this artifact
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What should change?"
          className="flex-1 rounded-lg border border-ink-600 bg-ink-900 px-4 py-2.5 text-sm placeholder:text-paper-200 focus:border-accent-indigo focus:outline-none"
          disabled={isLoading}
          aria-label="Refinement instruction"
        />
        <button
          type="submit"
          disabled={!value.trim() || isLoading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-amber px-4 py-2.5 text-sm font-medium text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Refine"
          )}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="rounded-full border border-ink-600 px-2.5 py-0.5 text-xs text-paper-200 hover:text-paper-50"
            disabled={isLoading}
          >
            {s}
          </button>
        ))}
      </div>

      {history.length > 0 && (
        <div className="mt-4 border-t border-ink-600 pt-3">
          <div className="mb-2 text-xs uppercase tracking-wider text-paper-200">
            Refinement history
          </div>
          <ol className="space-y-1 text-xs text-paper-100">
            {history.map((h, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-paper-200">{i + 1}.</span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
