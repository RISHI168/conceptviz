"use client";

import { useState } from "react";
import {
  Sandpack,
  SandpackProvider,
  SandpackLayout,
  SandpackPreview,
  SandpackCodeEditor,
} from "@codesandbox/sandpack-react";
import { Code2, Eye, RotateCcw } from "lucide-react";

type Props = {
  code: string;
  showCodeByDefault?: boolean;
};

// Tailwind in Sandpack is loaded via CDN so generated artifacts can use utility classes.
const indexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
    <style>
      html, body, #root { height: 100%; margin: 0; background: #0f0f1a; color: #f0f0f0; font-family: ui-sans-serif, system-ui, sans-serif; }
    </style>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

const indexJs = `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")).render(<App />);`;

export function ArtifactRenderer({ code, showCodeByDefault = false }: Props) {
  const [showCode, setShowCode] = useState(showCodeByDefault);
  const [key, setKey] = useState(0);

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-600">
      {/* Top bar with toggle controls */}
      <div className="flex items-center justify-between border-b border-ink-600 bg-ink-800 px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-paper-200">
          <span className="inline-block h-2 w-2 rounded-full bg-accent-teal" />
          <span>Live artifact</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowCode((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-paper-200 hover:bg-ink-700 hover:text-paper-50"
            aria-pressed={showCode}
          >
            {showCode ? (
              <>
                <Eye className="h-3.5 w-3.5" /> Preview only
              </>
            ) : (
              <>
                <Code2 className="h-3.5 w-3.5" /> Show code
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-paper-200 hover:bg-ink-700 hover:text-paper-50"
            aria-label="Restart artifact"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
        </div>
      </div>

      <SandpackProvider
        key={key}
        template="react"
        theme="dark"
        files={{
          "/App.js": { code, active: true },
          "/index.js": { code: indexJs, hidden: true },
          "/public/index.html": { code: indexHtml, hidden: true },
        }}
        customSetup={{
          dependencies: {
            react: "^18.3.1",
            "react-dom": "^18.3.1",
            "framer-motion": "^11.11.1",
            d3: "^7.9.0",
            recharts: "^2.13.0",
            "react-katex": "^3.0.1",
            katex: "^0.16.11",
            "lucide-react": "^0.454.0",
          },
        }}
        options={{
          classes: {
            "sp-wrapper": "!bg-ink-900",
            "sp-layout": "!bg-ink-900 !border-none",
            "sp-preview-container": "!bg-ink-900",
            "sp-code-editor": "!bg-ink-800",
          },
        }}
      >
        <SandpackLayout>
          <SandpackPreview
            style={{
              height: "560px",
              background: "#0f0f1a",
            }}
            showOpenInCodeSandbox={false}
            showRefreshButton={false}
          />
          {showCode && (
            <SandpackCodeEditor
              style={{ height: "560px" }}
              showLineNumbers
              showTabs={false}
              wrapContent
            />
          )}
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}
