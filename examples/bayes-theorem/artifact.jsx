import React, { useState, useMemo } from "react";

export default function App() {
  const [baseRate, setBaseRate] = useState(0.01); // prior P(D)
  const [sens, setSens] = useState(0.99);         // P(+|D)
  const [spec, setSpec] = useState(0.95);         // P(-|~D)

  const POP = 1000;

  const stats = useMemo(() => {
    const sick = Math.round(POP * baseRate);
    const well = POP - sick;
    const tp = Math.round(sick * sens);
    const fn = sick - tp;
    const tn = Math.round(well * spec);
    const fp = well - tn;
    const posTests = tp + fp;
    const ppv = posTests > 0 ? tp / posTests : 0;
    return { sick, well, tp, fn, tn, fp, posTests, ppv };
  }, [baseRate, sens, spec]);

  // Build grid of 1000 dots, categorized
  const dots = useMemo(() => {
    const arr = [];
    let idx = 0;
    // True positives (sick + positive test) - amber with pink ring
    for (let i = 0; i < stats.tp; i++) arr.push({ i: idx++, cls: "tp" });
    // False negatives (sick + negative test)
    for (let i = 0; i < stats.fn; i++) arr.push({ i: idx++, cls: "fn" });
    // False positives (well + positive test)
    for (let i = 0; i < stats.fp; i++) arr.push({ i: idx++, cls: "fp" });
    // True negatives (well + negative test)
    for (let i = 0; i < stats.tn; i++) arr.push({ i: idx++, cls: "tn" });
    return arr;
  }, [stats]);

  const COLS = 40, ROWS = 25;

  const colorFor = (cls) => {
    switch (cls) {
      case "tp": return { fill: "#ff7a9c", stroke: "#ffc857" }; // sick + tested positive
      case "fn": return { fill: "#ff7a9c", stroke: "transparent" }; // sick but missed
      case "fp": return { fill: "#242438", stroke: "#ffc857" }; // well + tested positive
      case "tn": return { fill: "#242438", stroke: "transparent" };
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-[#f0f0f0] p-6 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif mb-1">
          A positive test for a <em className="text-[#ff7a9c]">rare disease</em>
          <br /> usually means you're <em className="text-[#6ce5c8]">fine</em>.
        </h1>
        <p className="text-[#a0a0b0] mb-6 text-sm md:text-base">
          1,000 people. <span className="text-[#ff7a9c]">Pink dots</span> have the disease. Dots with a
          <span className="text-[#ffc857]"> yellow ring</span> tested positive.
        </p>

        {/* Dot grid */}
        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-4 mb-6">
          <svg viewBox={`0 0 ${COLS * 12} ${ROWS * 12}`} className="w-full h-auto">
            {dots.map((d, idx) => {
              const row = Math.floor(idx / COLS);
              const col = idx % COLS;
              const { fill, stroke } = colorFor(d.cls);
              return (
                <circle
                  key={idx}
                  cx={col * 12 + 6}
                  cy={row * 12 + 6}
                  r={3.5}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={1.5}
                />
              );
            })}
          </svg>
        </div>

        {/* The answer — big */}
        <div className="bg-gradient-to-br from-[#14141f] to-[#1a1a2e] border border-[#242438] rounded-2xl p-6 mb-6">
          <div className="text-xs uppercase tracking-wider text-[#a0a0b0] mb-2">
            If you test positive, the chance you actually have the disease is
          </div>
          <div className="text-5xl md:text-6xl font-serif text-[#ffc857]">
            {(stats.ppv * 100).toFixed(1)}%
          </div>
          <div className="mt-3 text-sm text-[#a0a0b0]">
            <span className="text-[#ff7a9c]">{stats.tp}</span> true positives
            out of{" "}
            <span className="text-[#ffc857]">{stats.posTests}</span> total positive tests
            {" "}(<span className="text-[#242438] bg-[#f0f0f0] px-1 rounded text-xs">·</span>{" "}
            <span className="text-[#f0f0f0]">{stats.fp}</span> false alarms)
          </div>
        </div>

        {/* Sliders */}
        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-5 space-y-5 mb-6">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <label>Base rate — fraction who actually have it</label>
              <span className="font-mono text-[#ff7a9c]">{(baseRate * 100).toFixed(1)}%</span>
            </div>
            <input type="range" min={0.001} max={0.5} step={0.001}
              value={baseRate} onChange={(e) => setBaseRate(parseFloat(e.target.value))}
              className="w-full" style={{ accentColor: "#ff7a9c" }} />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <label>Sensitivity — P(positive | sick)</label>
              <span className="font-mono text-[#ffc857]">{(sens * 100).toFixed(0)}%</span>
            </div>
            <input type="range" min={0.5} max={1} step={0.01}
              value={sens} onChange={(e) => setSens(parseFloat(e.target.value))}
              className="w-full" style={{ accentColor: "#ffc857" }} />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <label>Specificity — P(negative | well)</label>
              <span className="font-mono text-[#6ce5c8]">{(spec * 100).toFixed(0)}%</span>
            </div>
            <input type="range" min={0.5} max={1} step={0.01}
              value={spec} onChange={(e) => setSpec(parseFloat(e.target.value))}
              className="w-full" style={{ accentColor: "#6ce5c8" }} />
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs text-[#a0a0b0] self-center mr-2">Try:</span>
          <button onClick={() => { setBaseRate(0.001); setSens(0.99); setSpec(0.95); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ff7a9c]">
            Very rare disease
          </button>
          <button onClick={() => { setBaseRate(0.2); setSens(0.99); setSpec(0.95); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ffc857]">
            Common condition
          </button>
          <button onClick={() => { setBaseRate(0.01); setSens(0.99); setSpec(0.99); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#6ce5c8]">
            Near-perfect test
          </button>
        </div>

        <p className="text-sm text-[#a0a0b0] leading-relaxed">
          When a disease is rare, even a very accurate test produces mostly false alarms — because there
          are so many more healthy people for the test to fail on. The base rate is the single most
          important number, and it's the one doctors most often ignore.
        </p>
      </div>
    </div>
  );
}
