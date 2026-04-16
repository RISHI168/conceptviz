import React, { useState, useMemo, useEffect, useRef } from "react";

// Loss: 2D quadratic bowl with two minima. f(x,y) = (x²-1)² + y²
// Gradient: df/dx = 4x(x²-1), df/dy = 2y
const loss = (x, y) => Math.pow(x * x - 1, 2) + y * y;
const grad = (x, y) => [4 * x * (x * x - 1), 2 * y];

export default function App() {
  const [start, setStart] = useState({ x: -1.7, y: 1.2 });
  const [lr, setLr] = useState(0.05);
  const [trail, setTrail] = useState([]);
  const [running, setRunning] = useState(false);
  const rafRef = useRef(null);

  const W = 560, H = 360;
  const xMin = -2.2, xMax = 2.2, yMin = -1.6, yMax = 1.6;

  const toPx = (x, y) => [
    ((x - xMin) / (xMax - xMin)) * W,
    H - ((y - yMin) / (yMax - yMin)) * H,
  ];
  const fromPx = (px, py) => [
    xMin + (px / W) * (xMax - xMin),
    yMin + ((H - py) / H) * (yMax - yMin),
  ];

  // Precompute contour-ish heatmap
  const heatmap = useMemo(() => {
    const cells = [];
    const res = 40;
    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        const x = xMin + ((i + 0.5) / res) * (xMax - xMin);
        const y = yMin + ((j + 0.5) / res) * (yMax - yMin);
        const v = loss(x, y);
        cells.push({ i, j, v });
      }
    }
    const maxV = Math.max(...cells.map((c) => c.v));
    return { cells, res, maxV };
  }, []);

  // Run descent
  useEffect(() => {
    if (!running) return;
    let p = { ...start };
    const path = [p];
    setTrail([p]);
    let step = 0;
    const tick = () => {
      const [gx, gy] = grad(p.x, p.y);
      p = { x: p.x - lr * gx, y: p.y - lr * gy };
      path.push(p);
      step++;
      setTrail([...path]);
      // Stop if exploded or converged or hit step limit
      if (Math.abs(p.x) > 10 || Math.abs(p.y) > 10 || step > 120) {
        setRunning(false);
        return;
      }
      const [ggx, ggy] = grad(p.x, p.y);
      if (Math.hypot(ggx, ggy) < 0.001) {
        setRunning(false);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running]);

  const handleCanvasClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    const [x, y] = fromPx(px, py);
    setStart({ x, y });
    setTrail([{ x, y }]);
    setRunning(false);
  };

  const cellW = W / heatmap.res;
  const cellH = H / heatmap.res;

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-[#f0f0f0] p-6 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif mb-1">
          Gradient descent is a <em className="text-[#ffc857]">ball rolling downhill</em>.
        </h1>
        <p className="text-[#a0a0b0] mb-6 text-sm md:text-base">
          Click anywhere on the landscape to drop the ball. Press <strong>Run</strong>. Then try cranking the learning rate.
        </p>

        <div
          className="relative rounded-2xl overflow-hidden border border-[#242438] cursor-crosshair mb-4"
          onClick={handleCanvasClick}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
            {heatmap.cells.map(({ i, j, v }) => {
              const t = v / heatmap.maxV;
              const shade = Math.floor(30 + (1 - t) * 180);
              return (
                <rect
                  key={`${i}-${j}`}
                  x={i * cellW}
                  y={H - (j + 1) * cellH}
                  width={cellW + 0.5}
                  height={cellH + 0.5}
                  fill={`rgb(${Math.floor(shade * 0.5)}, ${Math.floor(shade * 0.55)}, ${Math.floor(shade * 0.95)})`}
                />
              );
            })}

            {/* Two minima markers */}
            {[-1, 1].map((mx) => {
              const [px, py] = toPx(mx, 0);
              return (
                <g key={mx}>
                  <circle cx={px} cy={py} r={5} fill="#6ce5c8" />
                  <circle cx={px} cy={py} r={11} fill="none" stroke="#6ce5c8" strokeOpacity="0.3" />
                </g>
              );
            })}

            {/* Trail */}
            {trail.length > 1 && (
              <path
                d={trail.map((p, i) => {
                  const [px, py] = toPx(p.x, p.y);
                  return `${i === 0 ? "M" : "L"} ${px} ${py}`;
                }).join(" ")}
                fill="none"
                stroke="#ffc857"
                strokeWidth="2"
                strokeOpacity="0.8"
              />
            )}

            {/* Current position */}
            {trail.length > 0 && (() => {
              const last = trail[trail.length - 1];
              const [px, py] = toPx(last.x, last.y);
              const inBounds = px >= 0 && px <= W && py >= 0 && py <= H;
              if (!inBounds) return null;
              return <circle cx={px} cy={py} r={7} fill="#ffc857" stroke="#0f0f1a" strokeWidth="2" />;
            })()}
          </svg>
          {trail.length > 0 && Math.max(Math.abs(trail[trail.length - 1].x), Math.abs(trail[trail.length - 1].y)) > 5 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-[#ff7a9c]/90 text-[#0f0f1a] px-4 py-2 rounded-lg font-medium text-sm">
                💥 Exploded — learning rate too high
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#14141f] border border-[#242438] rounded-2xl p-4 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm">
              Learning rate <span className="text-[#ffc857] font-mono">η = {lr.toFixed(3)}</span>
            </label>
            <button
              onClick={() => setRunning(true)}
              disabled={running}
              className="px-4 py-1.5 bg-[#7c83ff] text-[#0f0f1a] text-sm font-medium rounded-full disabled:opacity-40"
            >
              {running ? "Running…" : "Run"}
            </button>
          </div>
          <input
            type="range"
            min={0.001}
            max={0.5}
            step={0.001}
            value={lr}
            onChange={(e) => setLr(parseFloat(e.target.value))}
            className="w-full"
            style={{ accentColor: "#ffc857" }}
          />
          <div className="mt-4 pt-4 border-t border-[#242438] text-xs font-mono text-[#a0a0b0]">
            θ ← θ − <span className="text-[#ffc857]">η</span> · ∇L(θ)
            &nbsp;&nbsp;&nbsp; steps: <span className="text-[#f0f0f0]">{Math.max(0, trail.length - 1)}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-xs text-[#a0a0b0] self-center mr-2">Try:</span>
          <button onClick={() => { setLr(0.01); setRunning(false); setTrail([start]); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ffc857]">
            Small (crawls)
          </button>
          <button onClick={() => { setLr(0.08); setRunning(false); setTrail([start]); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ffc857]">
            Just right
          </button>
          <button onClick={() => { setLr(0.35); setRunning(false); setTrail([start]); }}
            className="px-3 py-1.5 text-xs rounded-full border border-[#242438] hover:border-[#ff7a9c]">
            Too large (explodes)
          </button>
        </div>

        <p className="text-sm text-[#a0a0b0] leading-relaxed">
          Training a neural network is this, but in millions of dimensions. The learning rate is the step size —
          too small and you take forever, too large and you leap past the valley entirely.
        </p>
      </div>
    </div>
  );
}
