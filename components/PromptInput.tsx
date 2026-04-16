"use client";

import { useRef, useState } from "react";
import { ImagePlus, Send, X } from "lucide-react";

type Props = {
  onSubmit: (prompt: string, imageBase64?: string) => void;
  isLoading: boolean;
};

const EXAMPLE_PROMPTS = [
  "Explain the Fourier transform",
  "How does attention work in a transformer",
  "Show me gradient descent on a loss landscape",
  "Visualize Bayes' theorem with a medical test example",
  "Pendulum in phase space",
];

export function PromptInput({ onSubmit, isLoading }: Props) {
  const [value, setValue] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!value.trim() || isLoading) return;
    onSubmit(value.trim(), image || undefined);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative rounded-2xl border border-ink-600 bg-ink-800 focus-within:border-accent-indigo">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
          }}
          placeholder="Describe a concept, paste a formula, or upload a figure…"
          rows={4}
          className="w-full resize-none rounded-2xl bg-transparent p-5 pr-14 text-paper-50 placeholder:text-paper-200 focus:outline-none"
          disabled={isLoading}
          aria-label="Concept description"
        />

        <div className="flex items-center justify-between border-t border-ink-600 px-4 py-3">
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
              aria-label="Upload image"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-paper-200 hover:bg-ink-700 hover:text-paper-50"
              disabled={isLoading}
            >
              <ImagePlus className="h-4 w-4" />
              {image ? "Replace image" : "Add image"}
            </button>
            {image && (
              <div className="relative">
                <img
                  src={image}
                  alt="Uploaded preview"
                  className="h-8 w-8 rounded border border-ink-600 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute -right-1 -top-1 rounded-full bg-ink-700 p-0.5 text-paper-200 hover:text-paper-50"
                  aria-label="Remove image"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <span className="text-xs text-paper-200">
              ⌘⏎ to submit
            </span>
          </div>
          <button
            type="submit"
            disabled={!value.trim() || isLoading}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent-indigo px-4 py-1.5 text-sm font-medium text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
            Generate
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-xs text-paper-200">Try:</span>
        {EXAMPLE_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setValue(p)}
            className="rounded-full border border-ink-600 px-3 py-1 text-xs text-paper-100 hover:border-accent-indigo hover:text-paper-50"
            disabled={isLoading}
          >
            {p}
          </button>
        ))}
      </div>
    </form>
  );
}
