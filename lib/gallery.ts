import { promises as fs } from "fs";
import path from "path";

export type GalleryEntry = {
  slug: string;
  title: string;
  description: string;
  domain: string;
  tags: string[];
  difficulty: "easy" | "medium" | "hard";
  screenshot?: string;
};

export type GalleryExample = GalleryEntry & {
  code: string;
  prompt: string;
  notes?: string;
};

const EXAMPLES_DIR = path.join(process.cwd(), "examples");

type RawMetadata = {
  slug: string;
  title: string;
  description: string;
  domain: string;
  tags?: string[];
  difficulty?: "easy" | "medium" | "hard";
  screenshot?: string;
  featured?: boolean;
};

async function readMetadata(slug: string): Promise<RawMetadata | null> {
  try {
    const raw = await fs.readFile(
      path.join(EXAMPLES_DIR, slug, "metadata.json"),
      "utf-8"
    );
    return JSON.parse(raw) as RawMetadata;
  } catch {
    return null;
  }
}

async function readFileOrNull(p: string): Promise<string | null> {
  try {
    return await fs.readFile(p, "utf-8");
  } catch {
    return null;
  }
}

/**
 * Loads all gallery examples, sorted with featured ones first.
 * Skips any example whose metadata or artifact file is missing.
 */
export async function loadGallery(): Promise<GalleryEntry[]> {
  let entries: string[] = [];
  try {
    entries = await fs.readdir(EXAMPLES_DIR);
  } catch {
    return [];
  }

  const results: Array<GalleryEntry & { featured: boolean }> = [];

  for (const slug of entries) {
    const stat = await fs.stat(path.join(EXAMPLES_DIR, slug)).catch(() => null);
    if (!stat?.isDirectory()) continue;

    const meta = await readMetadata(slug);
    if (!meta) continue;

    const hasArtifact = await fs
      .stat(path.join(EXAMPLES_DIR, slug, "artifact.jsx"))
      .then(() => true)
      .catch(() => false);
    if (!hasArtifact) continue;

    results.push({
      slug,
      title: meta.title,
      description: meta.description,
      domain: meta.domain,
      tags: meta.tags ?? [],
      difficulty: meta.difficulty ?? "medium",
      screenshot: meta.screenshot,
      featured: meta.featured ?? false,
    });
  }

  results.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.title.localeCompare(b.title);
  });

  return results.map(({ featured: _, ...rest }) => rest);
}

/**
 * Loads a single gallery example with its full artifact code, prompt, and notes.
 */
export async function loadExample(slug: string): Promise<GalleryExample | null> {
  const meta = await readMetadata(slug);
  if (!meta) return null;

  const code = await readFileOrNull(
    path.join(EXAMPLES_DIR, slug, "artifact.jsx")
  );
  if (!code) return null;

  const prompt =
    (await readFileOrNull(path.join(EXAMPLES_DIR, slug, "prompt.md"))) ?? "";
  const notesRaw = await readFileOrNull(
    path.join(EXAMPLES_DIR, slug, "notes.md")
  );

  return {
    slug,
    title: meta.title,
    description: meta.description,
    domain: meta.domain,
    tags: meta.tags ?? [],
    difficulty: meta.difficulty ?? "medium",
    screenshot: meta.screenshot,
    code,
    prompt,
    notes: notesRaw
      ? notesRaw
          .split("\n\n")
          .map((p) => `<p>${p.replace(/\n/g, " ")}</p>`)
          .join("\n")
      : undefined,
  };
}
