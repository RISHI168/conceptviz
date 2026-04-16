"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { PromptInput } from "@/components/PromptInput";
import { ArtifactRenderer } from "@/components/ArtifactRenderer";
import { IterationPanel } from "@/components/IterationPanel";
import { extractArtifact } from "@/lib/artifact-extractor";

type HistoryEntry = {
  prompt: string;
  code: string;
  intro: string;
  outro: string;
};

export default function CreatePage() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const current = history[history.length - 1];

  const handleGenerate = async (prompt: string, imageBase64?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, imageBase64 }),
      });

      if (!res.ok) {
        const { error: errMsg } = await res.json().catch(() => ({}));
        throw new Error(errMsg || `Request failed: ${res.status}`);
      }

      const { content } = await res.json();
      const parsed = extractArtifact(content);

      setHistory([
        { prompt, code: parsed.code, intro: parsed.intro, outro: parsed.outro },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleIterate = async (refinement: string) => {
    if (!current) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/iterate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          previousCode: current.code,
          originalPrompt: history[0].prompt,
          refinement,
        }),
      });

      if (!res.ok) {
        const { error: errMsg } = await res.json().catch(() => ({}));
        throw new Error(errMsg || `Request failed: ${res.status}`);
      }

      const { content } = await res.json();
      const parsed = extractArtifact(content);

      setHistory([
        ...history,
        {
          prompt: refinement,
          code: parsed.code,
          intro: parsed.intro,
          outro: parsed.outro,
        },
      ]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-paper-200 hover:text-paper-50"
      >
        <ArrowLeft className="h-4 w-4" /> Back to gallery
      </Link>

      <header className="mt-4 mb-10">
        <h1 className="font-display text-4xl md:text-5xl">
          Build an explainer.
        </h1>
        <p className="mt-2 text-paper-200">
          Describe a concept, paste a formula, or upload a figure from a paper.
        </p>
      </header>

      {!current && (
        <PromptInput onSubmit={handleGenerate} isLoading={isLoading} />
      )}

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-accent-rose/40 bg-accent-rose/10 px-4 py-3 text-sm text-accent-rose"
        >
          {error}
        </div>
      )}

      {isLoading && !current && (
        <div className="mt-10 flex items-center justify-center gap-3 text-paper-200">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Claude is designing the visual…</span>
        </div>
      )}

      {current && (
        <div className="mt-6 space-y-6">
          {current.intro && (
            <p className="text-lg text-paper-100">{current.intro}</p>
          )}

          <ArtifactRenderer code={current.code} />

          {current.outro && (
            <p className="text-sm text-paper-200">{current.outro}</p>
          )}

          <IterationPanel
            onIterate={handleIterate}
            isLoading={isLoading}
            history={history.slice(1).map((h) => h.prompt)}
          />

          <button
            type="button"
            onClick={() => {
              setHistory([]);
              setError(null);
            }}
            className="text-sm text-paper-200 underline hover:text-paper-50"
          >
            Start over
          </button>
        </div>
      )}
    </main>
  );
}
