import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";

const HARMONIC_COLORS = [
  "#7c83ff", "#ff7a9c", "#ffc857", "#6ce5c8", "#b77cff", "#ff9a6c", "#6cd0ff", "#ffd86c",
];

const PRESETS = {
  square: [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7, 0],
  sawtooth: [1, -1 / 2, 1 / 3, -1 / 4, 1 / 5, -1 / 6, 1 / 7, -1 / 8],
  triangle: [1, 0, -1 / 9, 0, 1 / 25, 0, -1 / 49, 0],
  flat: [0, 0, 0, 0, 0, 0, 0, 0],
};

export default function App() {
  const [amps, setAmps] = useState(PRESETS.square);

  const samples = 400;
  const curve = useMemo(() => {
    const pts = [];
    for (let i = 0; i < samples; i++) {
      const t = (i / samples) * 2 * Math.PI;
      let y = 0;
      amps.forEach((a, k) => {
        y += a * Math.sin((k + 1) * t);
      });
      pts.push({ x: i, y });
    }
    const maxAbs = Math.max(1, ...pts.map((p) => Math.abs(p.y)));
    return { pts, maxAbs };
  }, [amps]);

  const harmonicCurves = useMemo(() => {
    return amps.map((a, k) => {
      const pts = [];
      for (let i = 0; i < samples; i++) {
        const t = (i / samples) * 2 * Math.PI;
        pts.push({ x: i, y: a * Math.sin((k + 1) * t) });
      }
      return pts;
    });
  }, [amps]);

  const W = 560;
  const H = 180;
  const pad = 10;

  const toPath = (pts, maxAbs) => {
    return pts
      .map((p, i) => {
        const x = (p.x / (samples - 1)) * (W - 2 * pad) + pad;
        const y = H / 2 - (p.y / maxAbs) * (H / 2 - pad);
        return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-[#f0f0f0] p-6 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif mb-1">
          Any signal is a <em className="text-[#7c83ff]">sum of sine waves</em>.
        </h1>
        <p className="text-[#a0a0b0] mb-6 text-sm md:text-base">
          Drag any slider to change a harmonic's amplitude. The blue curve on top is the sum of the faded curves below.
        </p>

        {/* Main signal */}
        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-4 mb-6">
          <div className="text-xs text-[#a0a0b0] mb-2">Resulting signal</div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxHeight: 200 }}>
            <line x1={pad} y1={H / 2} x2={W - pad} y2={H / 2} stroke="#242438" strokeWidth="1" />
            {harmonicCurves.map((pts, k) => (
              <motion.path
                key={k}
                d={toPath(pts, curve.maxAbs)}
                fill="none"
                stroke={HARMONIC_COLORS[k]}
                strokeWidth="1"
                strokeOpacity={Math.abs(amps[k]) > 0.01 ? 0.35 : 0}
                initial={false}
                animate={{ d: toPath(pts, curve.maxAbs) }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
            <motion.path
              d={toPath(curve.pts, curve.maxAbs)}
              fill="none"
              stroke="#7c83ff"
              strokeWidth="2.5"
              initial={false}
              animate={{ d: toPath(curve.pts, curve.maxAbs) }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>

        {/* Harmonics panel */}
        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-4 md:p-6 mb-6">
          <div className="text-xs text-[#a0a0b0] mb-3">Harmonics · the building blocks</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {amps.map((a, k) => (
              <div key={k}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: HARMONIC_COLORS[k] }}>
                    sin({k + 1}x)
                  </span>
                  <span className="font-mono text-[#a0a0b0]">
                    {a.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.01}
                  value={a}
                  onChange={(e) => {
                    const next = [...amps];
                    next[k] = parseFloat(e.target.value);
                    setAmps(next);
                  }}
                  className="w-full accent-[#7c83ff]"
                  style={{ accentColor: HARMONIC_COLORS[k] }}
                  aria-label={`Amplitude of harmonic ${k + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs text-[#a0a0b0] self-center mr-2">Try a preset:</span>
          {Object.entries(PRESETS).map(([name, values]) => (
            <button
              key={name}
              onClick={() => setAmps(values)}
              className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#7c83ff] hover:text-[#7c83ff] transition-colors capitalize"
            >
              {name}
            </button>
          ))}
        </div>

        <p className="text-sm text-[#a0a0b0] leading-relaxed">
          That jagged square wave? It's nothing more than a stack of smooth sines — each one faster than the last,
          each one softer. Give a computer enough of them and it can build any shape you want. This is the trick
          behind MP3s, MRI scans, JPEGs, and half of modern physics.
        </p>
      </div>
    </div>
  );
}
