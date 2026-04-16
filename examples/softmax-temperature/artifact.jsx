import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";

const TOKENS = [
  { text: "jumped", logit: 5.2, color: "#7c83ff" },
  { text: "ran", logit: 4.1, color: "#ff7a9c" },
  { text: "sat", logit: 3.5, color: "#ffc857" },
  { text: "sang", logit: 2.8, color: "#6ce5c8" },
  { text: "exploded", logit: 0.4, color: "#b77cff" },
  { text: "photosynthesized", logit: -2.1, color: "#ff9a6c" },
];

const softmax = (logits, T) => {
  const scaled = logits.map((l) => l / T);
  const max = Math.max(...scaled);
  const exps = scaled.map((l) => Math.exp(l - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

export default function App() {
  const [T, setT] = useState(1);
  const probs = useMemo(
    () => softmax(TOKENS.map((t) => t.logit), T),
    [T]
  );

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-[#f0f0f0] p-6 md:p-10 font-sans">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif mb-1">
          Temperature is how <em className="text-[#ffc857]">certain</em> the model is.
        </h1>
        <p className="text-[#a0a0b0] mb-6 text-sm md:text-base">
          The prompt: <span className="font-mono text-[#f0f0f0]">"The cat ___"</span>. Each bar is a candidate next word.
          Drag the slider below.
        </p>

        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-5 md:p-6 mb-6">
          <div className="space-y-3">
            {TOKENS.map((t, i) => (
              <div key={t.text} className="flex items-center gap-3">
                <div className="w-32 md:w-40 text-right font-mono text-sm" style={{ color: t.color }}>
                  {t.text}
                </div>
                <div className="flex-1 h-7 rounded bg-[#0f0f1a] overflow-hidden relative">
                  <motion.div
                    className="h-full rounded"
                    style={{ background: t.color }}
                    animate={{ width: `${probs[i] * 100}%` }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <div className="w-14 text-right font-mono text-xs text-[#a0a0b0]">
                  {(probs[i] * 100).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm">
              Temperature <span className="text-[#ffc857] font-mono">T = {T.toFixed(2)}</span>
            </label>
            <span className="text-xs text-[#a0a0b0]">
              {T < 0.3 ? "freezing — always picks the top" :
               T < 0.8 ? "cold — strong favorite" :
               T < 1.2 ? "default" :
               T < 2.5 ? "warm — more variety" :
                         "boiling — nearly random"}
            </span>
          </div>
          <input
            type="range"
            min={0.1}
            max={5}
            step={0.05}
            value={T}
            onChange={(e) => setT(parseFloat(e.target.value))}
            className="w-full"
            style={{ accentColor: "#ffc857" }}
          />
          <div className="mt-4 pt-4 border-t border-[#242438] text-xs font-mono text-[#a0a0b0]">
            P(token) = exp(logit / <span className="text-[#ffc857]">T</span>) / Σ exp(logit / <span className="text-[#ffc857]">T</span>)
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs text-[#a0a0b0] self-center mr-2">Try:</span>
          {[
            { label: "Freezing (T=0.1)", v: 0.1 },
            { label: "Default (T=1)", v: 1 },
            { label: "Creative (T=1.5)", v: 1.5 },
            { label: "Chaotic (T=4)", v: 4 },
          ].map((p) => (
            <button key={p.label} onClick={() => setT(p.v)}
              className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ffc857]">
              {p.label}
            </button>
          ))}
        </div>

        <p className="text-sm text-[#a0a0b0] leading-relaxed">
          Low temperature sharpens the distribution — the model becomes predictable and repeats itself. High temperature
          flattens it — the model starts picking nonsense tokens with almost the same probability as sensible ones.
          The word "exploded" never had a chance at T=0.1. At T=4, it's almost as likely as "jumped."
        </p>
      </div>
    </div>
  );
}
