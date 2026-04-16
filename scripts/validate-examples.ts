#!/usr/bin/env tsx
/**
 * Validates that every example folder has the required files and a
 * well-formed metadata.json. Run as part of CI before merging PRs that
 * add examples.
 *
 * Usage:  npm run validate:examples
 */

import { promises as fs } from "fs";
import path from "path";

const EXAMPLES_DIR = path.join(process.cwd(), "examples");
const REQUIRED_FILES = ["metadata.json", "prompt.md", "artifact.jsx", "notes.md"];
const REQUIRED_META = ["slug", "title", "description", "domain"];
const VALID_DOMAINS = [
  "mathematics",
  "machine-learning",
  "physics",
  "data-statistics",
  "algorithms",
  "paper-figures",
];

type Issue = { slug: string; file?: string; message: string };

async function main() {
  const entries = await fs.readdir(EXAMPLES_DIR);
  const issues: Issue[] = [];
  let checked = 0;

  for (const slug of entries) {
    const dir = path.join(EXAMPLES_DIR, slug);
    const stat = await fs.stat(dir).catch(() => null);
    if (!stat?.isDirectory()) continue;
    checked++;

    for (const file of REQUIRED_FILES) {
      const exists = await fs
        .stat(path.join(dir, file))
        .then(() => true)
        .catch(() => false);
      if (!exists) {
        issues.push({ slug, file, message: "missing required file" });
      }
    }

    const metaPath = path.join(dir, "metadata.json");
    const metaExists = await fs
      .stat(metaPath)
      .then(() => true)
      .catch(() => false);
    if (!metaExists) continue;

    try {
      const raw = await fs.readFile(metaPath, "utf-8");
      const meta = JSON.parse(raw);

      for (const key of REQUIRED_META) {
        if (!meta[key]) {
          issues.push({
            slug,
            file: "metadata.json",
            message: `missing required field: ${key}`,
          });
        }
      }

      if (meta.slug && meta.slug !== slug) {
        issues.push({
          slug,
          file: "metadata.json",
          message: `slug field "${meta.slug}" does not match folder name "${slug}"`,
        });
      }

      if (meta.domain && !VALID_DOMAINS.includes(meta.domain)) {
        issues.push({
          slug,
          file: "metadata.json",
          message: `invalid domain "${meta.domain}" (must be one of: ${VALID_DOMAINS.join(", ")})`,
        });
      }
    } catch (e) {
      issues.push({
        slug,
        file: "metadata.json",
        message: `invalid JSON: ${e instanceof Error ? e.message : String(e)}`,
      });
    }
  }

  console.log(`Checked ${checked} example folders.\n`);

  if (issues.length === 0) {
    console.log("✓ All examples valid.");
    return;
  }

  console.error(`✗ ${issues.length} issue${issues.length === 1 ? "" : "s"} found:\n`);
  for (const { slug, file, message } of issues) {
    console.error(`  ${slug}${file ? `/${file}` : ""}: ${message}`);
  }
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
