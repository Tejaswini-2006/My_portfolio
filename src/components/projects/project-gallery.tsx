"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";

interface GalleryItem {
  src: string;
  caption: string;
}

export function ProjectGallery({
  title,
  items,
}: {
  title: string;
  items: GalleryItem[];
}) {
  const [active, setActive] = React.useState<GalleryItem | null>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setActive(item)}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-left dark:border-slate-800"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={item.src}
                alt={`${title} — ${item.caption}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/75 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
            </div>
            <div className="bg-white px-4 py-2.5 text-xs text-slate-600 dark:bg-[#0f1623] dark:text-slate-400">
              {item.caption}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image preview`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950/80 text-white hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={active.src}
                  alt={active.caption}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="border-t border-slate-800 px-5 py-3 text-sm text-slate-300">
                {active.caption}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
