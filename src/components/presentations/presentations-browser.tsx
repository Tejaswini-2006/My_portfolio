"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  Presentation,
  Search,
  Users,
  X,
} from "lucide-react";
import type { PresentationCategory, PresentationItem } from "@/types/portfolio";
import { presentationCategories } from "@/data/presentations";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PresentationsBrowser({
  items,
}: {
  items: PresentationItem[];
}) {
  const [category, setCategory] = React.useState<"All" | PresentationCategory>("All");
  const [query, setQuery] = React.useState("");
  const [preview, setPreview] = React.useState<PresentationItem | null>(null);

  React.useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { All: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.event?.toLowerCase().includes(q) ?? false) ||
        (item.team?.toLowerCase().includes(q) ?? false) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [items, category, query]);

  return (
    <div className="mt-10 space-y-6">
      {/* Search & Category Filter */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0f1623]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search presentations by title, topic, event, or team..."
            aria-label="Search presentations"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {presentationCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:text-white"
                )}
              >
                <span>{cat}</span>
                <span className="font-mono text-[10px] opacity-70">
                  {counts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
        Showing {filtered.length} of {items.length} presentations
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-14 text-center dark:border-slate-700">
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            No matching presentations
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search or choosing another category.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.24) }}
              className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1623] dark:hover:border-teal-400/40 dark:hover:shadow-black/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
                  <Presentation className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  <Badge variant="accent">{item.category}</Badge>
                  {item.needsReview ? (
                    <Badge variant="amber">Verify details</Badge>
                  ) : null}
                </div>
              </div>

              <h2 className="mt-4 font-display text-lg font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                {item.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-400">
                {item.topic}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>

              <div className="mt-4 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                {item.event ? (
                  <p className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span className="truncate">{item.event}</span>
                  </p>
                ) : null}
                {item.team ? (
                  <p className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span className="truncate">{item.team}</span>
                  </p>
                ) : null}
              </div>

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pb-3 pt-3 text-[11px] font-mono text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" />
                    {item.slideCount ? `${item.slideCount} slides` : "Deck"}
                    {" · "}
                    {item.pdfUrl && item.pptxUrl
                      ? "PDF + PPTX"
                      : item.pptxUrl
                        ? "PPTX"
                        : "PDF"}
                  </span>
                  <span>{item.fileSizeLabel}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.pdfUrl ? (
                    <Button
                      size="sm"
                      variant="primary"
                      className="flex-1"
                      onClick={() => setPreview(item)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview PDF</span>
                    </Button>
                  ) : null}

                  {item.pdfUrl ? (
                    <a
                      href={item.pdfUrl}
                      download
                      aria-label={`Download PDF for ${item.title}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        item.pptxUrl ? "" : "px-3"
                      )}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PDF</span>
                    </a>
                  ) : null}

                  {item.pptxUrl ? (
                    <a
                      href={item.pptxUrl}
                      download
                      aria-label={`Download PPTX for ${item.title}`}
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "sm" })
                      )}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PPTX</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Inline Presentation Preview Modal */}
      <AnimatePresence>
        {preview ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setPreview(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ppt-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0c121e]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-4 py-3.5 sm:px-6 dark:border-slate-800">
                <div className="min-w-0">
                  <h2
                    id="ppt-preview-title"
                    className="truncate font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white"
                  >
                    {preview.title}
                  </h2>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {preview.topic}
                    {preview.slideCount ? ` · ${preview.slideCount} slides` : ""}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {preview.pdfUrl ? (
                    <a
                      href={preview.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "hidden sm:inline-flex"
                      )}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Tab</span>
                    </a>
                  ) : null}

                  {preview.pdfUrl ? (
                    <a
                      href={preview.pdfUrl}
                      download
                      className={cn(
                        buttonVariants({ variant: "primary", size: "sm" })
                      )}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  ) : null}

                  {preview.pptxUrl ? (
                    <a
                      href={preview.pptxUrl}
                      download
                      className={cn(
                        buttonVariants({ variant: "secondary", size: "sm" })
                      )}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>PPTX</span>
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setPreview(null)}
                    aria-label="Close presentation preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-slate-100 dark:bg-slate-950">
                {preview.pdfUrl ? (
                  <iframe
                    src={preview.pdfUrl}
                    title={preview.title}
                    className="h-full w-full bg-white"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                    <Presentation className="h-12 w-12 text-slate-400" />
                    <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
                      Browsers cannot preview raw PPTX files inline. Download
                      the PPTX file below to view it in PowerPoint, Keynote, or
                      Google Slides.
                    </p>
                    {preview.pptxUrl ? (
                      <a
                        href={preview.pptxUrl}
                        download
                        className={cn(buttonVariants({ variant: "primary" }))}
                      >
                        <Download className="h-4 w-4" />
                        <span>Download PPTX</span>
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
