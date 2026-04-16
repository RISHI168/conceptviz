#!/usr/bin/env tsx
/**
 * Assembles prompt modules into a single conceptviz.md.
 *
 * Usage:  npm run build:prompt
 *
 * The output is committed so users can grab the pre-assembled prompt without
 * needing to run the script. CI should re-run this and fail the build if the
 * committed conceptviz.md drifts from what the modules produce.
 */

import { promises as fs } from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "prompts");
const MODULES_DIR = path.join(ROOT, "modules");
const DOMAINS_DIR = path.join(MODULES_DIR, "domains");
const OUT_PATH = path.join(ROOT, "conceptviz.md");

const CORE_ORDER = [
  "00-philosophy.md",
  "01-inputs.md",
  "02-interaction-vocabulary.md",
  "03-visual-design.md",
  "04-explanation-arc.md",
  "05-technical-standards.md",
  "06-voice-and-writing.md",
  "07-response-format.md",
  "08-quality-checklist.md",
];

const DOMAIN_ORDER = [
  "mathematics.md",
  "machine-learning.md",
  "physics.md",
  "data-statistics.md",
  "algorithms.md",
  "paper-figures.md",
];

const HEADER = `# ConceptViz — Interactive Concept Explainer

> This file is auto-assembled from \`prompts/modules/\`.
> Run \`npm run build:prompt\` after editing any module to regenerate.

---

`;

async function readModule(dir: string, filename: string): Promise<string> {
  const raw = await fs.readFile(path.join(dir, filename), "utf-8");
  // Strip the leading "# Module XX — Title" heading so assembled output flows.
  return raw.replace(/^#\s+Module\s+\d+.*?\n+/, "").trim();
}

async function main() {
  const coreSections = await Promise.all(
    CORE_ORDER.map((f) => readModule(MODULES_DIR, f))
  );

  const domainSections = await Promise.all(
    DOMAIN_ORDER.map(async (f) => {
      const raw = await fs.readFile(path.join(DOMAINS_DIR, f), "utf-8");
      return raw.replace(/^#\s+Domain Playbook\s+—\s+/, "### ").trim();
    })
  );

  const body = [
    ...coreSections,
    "---\n\n## Domain Playbooks\n\nAdapt based on the concept's domain.",
    ...domainSections,
  ].join("\n\n---\n\n");

  const output = HEADER + body + "\n";

  await fs.writeFile(OUT_PATH, output, "utf-8");

  const bytes = Buffer.byteLength(output, "utf-8");
  console.log(`✓ Wrote ${OUT_PATH}`);
  console.log(`  ${CORE_ORDER.length} core modules + ${DOMAIN_ORDER.length} domain playbooks`);
  console.log(`  ${bytes.toLocaleString()} bytes, ~${Math.round(bytes / 4).toLocaleString()} tokens`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
