import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { loadExample, loadGallery } from "@/lib/gallery";
import { ArtifactRenderer } from "@/components/ArtifactRenderer";

export async function generateStaticParams() {
  const examples = await loadGallery();
  return examples.map((e) => ({ slug: e.slug }));
}

export default async function ExamplePage({
  params,
}: {
  params: { slug: string };
}) {
  const example = await loadExample(params.slug);
  if (!example) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-paper-200 hover:text-paper-50"
      >
        <ArrowLeft className="h-4 w-4" /> Back to gallery
      </Link>

      <header className="mt-4 mb-10">
        <div className="mb-3 flex flex-wrap gap-2">
          {example.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink-600 px-2.5 py-0.5 text-xs text-paper-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-display text-4xl md:text-5xl">{example.title}</h1>
        <p className="mt-2 max-w-2xl text-paper-200">{example.description}</p>
      </header>

      <ArtifactRenderer code={example.code} />

      {example.notes && (
        <section className="mt-10 rounded-2xl border border-ink-600 p-6">
          <h2 className="font-display text-xl">Designer's notes</h2>
          <div
            className="mt-3 space-y-3 text-sm leading-relaxed text-paper-200"
            dangerouslySetInnerHTML={{ __html: example.notes }}
          />
        </section>
      )}

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/create"
          className="rounded-full bg-accent-indigo px-5 py-2.5 text-sm font-medium text-ink-900"
        >
          Build one like this
        </Link>
        <Link
          href="/"
          className="rounded-full border border-ink-600 px-5 py-2.5 text-sm font-medium text-paper-100 hover:bg-ink-700"
        >
          See more examples
        </Link>
      </div>
    </main>
  );
}
