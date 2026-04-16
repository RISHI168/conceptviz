"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { GalleryEntry } from "@/lib/gallery";

type Props = {
  examples: GalleryEntry[];
};

const DOMAIN_COLORS: Record<string, string> = {
  mathematics: "text-accent-amber border-accent-amber/40",
  "machine-learning": "text-accent-indigo border-accent-indigo/40",
  physics: "text-accent-teal border-accent-teal/40",
  "data-statistics": "text-accent-rose border-accent-rose/40",
  algorithms: "text-accent-indigo border-accent-indigo/40",
  "paper-figures": "text-paper-100 border-paper-200/40",
};

export function GalleryGrid({ examples }: Props) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } },
      }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {examples.map((e) => (
        <motion.div
          key={e.slug}
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link
            href={`/example/${e.slug}`}
            className="group block h-full overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 transition-colors hover:border-accent-indigo/60"
          >
            <div className="aspect-[16/10] overflow-hidden bg-ink-700">
              {e.screenshot ? (
                <img
                  src={e.screenshot}
                  alt={e.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-paper-200">
                  <span className="font-display text-4xl opacity-30">
                    {e.title.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <div className="p-5">
              <div
                className={`mb-2 inline-block rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                  DOMAIN_COLORS[e.domain] ??
                  "border-paper-200/40 text-paper-200"
                }`}
              >
                {e.domain.replace("-", " ")}
              </div>
              <h3 className="font-display text-xl text-paper-50 group-hover:text-accent-indigo">
                {e.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-paper-200">
                {e.description}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
}
