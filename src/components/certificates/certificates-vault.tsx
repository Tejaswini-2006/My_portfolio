"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Folder,
  Grid,
  Image as ImageIcon,
  Info,
  List,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { CertificateItem } from "@/types/portfolio";
import { certificateCategories, certificateYears } from "@/data/certificates";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn, formatCategoryLabel } from "@/lib/utils";

export function CertificatesVault({ items }: { items: CertificateItem[] }) {
  const searchParams = useSearchParams();
  const [category, setCategory] = React.useState<string>("all");
  const [year, setYear] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [mobileInfoId, setMobileInfoId] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<CertificateItem | null>(null);
  const [zoomed, setZoomed] = React.useState(false);

  React.useEffect(() => {
    const openId = searchParams.get("open");
    if (openId) {
      const match = items.find((c) => c.id === openId);
      if (match) setSelected(match);
    }
  }, [searchParams, items]);

  React.useEffect(() => {
    setZoomed(false);
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((cert) => {
      const matchesCat = category === "all" || cert.category === category;
      const matchesYear = year === "all" || String(cert.year) === year;
      const matchesQ =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.organization.toLowerCase().includes(q) ||
        cert.eventName.toLowerCase().includes(q) ||
        cert.shortDescription.toLowerCase().includes(q) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesYear && matchesQ;
    });
  }, [items, category, year, query]);

  const activeCategoryObj = certificateCategories.find((c) => c.id === category);

  return (
    <div className="mt-10 space-y-6">
      {/* Category Folder Tabs */}
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8">
        {certificateCategories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                "flex flex-col items-start rounded-xl border p-3 text-left transition-all",
                active
                  ? "border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-400/15 dark:text-teal-200"
                  : "border-slate-200/90 bg-white text-slate-700 hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623] dark:text-slate-300"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <Folder
                  className={cn(
                    "h-4 w-4",
                    active ? "text-teal-300" : "text-teal-600 dark:text-teal-400"
                  )}
                />
                <span className="font-mono text-[11px] opacity-75">
                  {counts[cat.id] || 0}
                </span>
              </div>
              <span className="mt-2 text-xs font-semibold leading-snug">
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search / Year / View Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0f1623]">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by certificate, event, issuer, or credential ID..."
            aria-label="Search certificates"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          aria-label="Filter by year"
          className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 sm:w-36 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        >
          <option value="all">All Years</option>
          {certificateYears.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>

        <div className="inline-flex rounded-lg border border-slate-300 p-0.5 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-md",
              viewMode === "grid"
                ? "bg-slate-900 text-white dark:bg-teal-400 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-label="List view"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-md",
              viewMode === "list"
                ? "bg-slate-900 text-white dark:bg-teal-400 dark:text-slate-950"
                : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Breadcrumb Path */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <p className="font-mono">
          {activeCategoryObj?.folder ?? "certificates/"}
        </p>
        <p className="font-mono">
          {filtered.length} {filtered.length === 1 ? "item" : "items"} · Public access
        </p>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-14 text-center dark:border-slate-700">
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            No matching certificates
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Adjust your search query, category folder, or year filter.
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => {
            const showTip = hoveredId === cert.id || mobileInfoId === cert.id;
            return (
              <div
                key={cert.id}
                className="relative"
                onMouseEnter={() => setHoveredId(cert.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(cert)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(cert);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/60 hover:shadow-md dark:border-slate-800 dark:bg-[#0f1623] dark:hover:border-teal-400/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-teal-300">
                        {cert.fileType === "pdf" ? (
                          <FileText className="h-4 w-4" />
                        ) : (
                          <ImageIcon className="h-4 w-4" />
                        )}
                      </span>
                      <Badge
                        variant={
                          cert.achievementType === "Shortlisted" ||
                          cert.achievementType === "Recommendation" ||
                          cert.achievementType === "Media Feature"
                            ? "accent"
                            : "default"
                        }
                      >
                        {cert.achievementType}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`Preview details for ${cert.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setMobileInfoId((prev) =>
                            prev === cert.id ? null : cert.id
                          );
                        }}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-100 sm:hidden dark:border-slate-700 dark:text-slate-400"
                      >
                        <Info className="h-3.5 w-3.5" />
                      </button>
                      <Eye
                        className="h-4 w-4 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-400">
                    {cert.organization}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cert.shortDescription}
                  </p>

                  <div className="mt-auto mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    <span>{cert.date}</span>
                    <span className="uppercase">{cert.fileType} · View</span>
                  </div>
                </div>

                {/* Hover / Tap Metadata Tooltip Preview */}
                <AnimatePresence>
                  {showTip ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="pointer-events-none absolute bottom-[calc(100%+8px)] left-2 right-2 z-30 rounded-xl border border-slate-200 bg-white/95 p-3.5 text-xs shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
                    >
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        {formatCategoryLabel(cert.category)} · {cert.achievementType}
                      </p>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                        {cert.eventName}
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                        Organizer: {cert.organization}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Date/Year: {cert.date}
                        {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                        {cert.shortDescription}
                      </p>
                      <p className="mt-2 font-mono text-[10px] text-teal-700 dark:text-teal-300">
                        Click to preview &amp; download {cert.fileType.toUpperCase()}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0f1623]">
          {filtered.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelected(cert)}
              className="flex w-full flex-col gap-2 p-4 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-900/60"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cert.title}
                  </span>
                  <Badge variant="default">{cert.achievementType}</Badge>
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                  {cert.organization} · {cert.eventName}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>{cert.date}</span>
                <span className="uppercase">{cert.fileType}</span>
                <Eye className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Instant Public Certificate Preview Modal (NO PASSWORD) */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-viewer-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0c121e]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 px-4 py-3.5 sm:px-6 dark:border-slate-800">
                <div className="flex min-w-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Go back"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0">
                    <h2
                      id="cert-viewer-title"
                      className="truncate font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white"
                    >
                      {selected.title}
                    </h2>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {selected.organization} · {selected.date}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={selected.publicUrl}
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
                  <a
                    href={selected.publicUrl}
                    download
                    className={cn(
                      buttonVariants({ variant: "primary", size: "sm" }),
                      "hidden sm:inline-flex"
                    )}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close certificate viewer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid flex-1 overflow-hidden lg:grid-cols-12">
                <div className="relative flex flex-1 flex-col overflow-hidden bg-slate-100 lg:col-span-9 dark:bg-slate-950">
                  {selected.fileType === "image" ? (
                    <>
                      <div className="flex items-center justify-end gap-2 border-b border-slate-200/80 bg-white/80 px-4 py-2 dark:border-slate-800 dark:bg-slate-900/70">
                        <button
                          type="button"
                          onClick={() => setZoomed((z) => !z)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          {zoomed ? (
                            <>
                              <ZoomOut className="h-3.5 w-3.5" />
                              <span>Fit view</span>
                            </>
                          ) : (
                            <>
                              <ZoomIn className="h-3.5 w-3.5" />
                              <span>Zoom</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="flex-1 overflow-auto p-4">
                        <div className="flex min-h-full items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={selected.publicUrl}
                            alt={selected.title}
                            className={cn(
                              "rounded-lg shadow-lg transition-all duration-200",
                              zoomed
                                ? "w-[150%] max-w-none"
                                : "max-h-[72vh] w-auto max-w-full object-contain"
                            )}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <iframe
                      src={selected.publicUrl}
                      title={selected.title}
                      className="h-full w-full flex-1 bg-white"
                    />
                  )}
                </div>

                <aside className="flex flex-col gap-4 overflow-y-auto border-t border-slate-200/80 bg-white p-5 lg:col-span-3 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-[#0f1623]">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="accent">
                      {formatCategoryLabel(selected.category)}
                    </Badge>
                    <Badge variant="sky">{selected.achievementType}</Badge>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Event / Course
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {selected.eventName}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Organization
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                      {selected.organization}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Date
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                      {selected.date}
                    </p>
                  </div>

                  {selected.credentialId ? (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Credential ID
                      </p>
                      <p className="mt-1 break-all font-mono text-xs text-teal-700 dark:text-teal-300">
                        {selected.credentialId}
                      </p>
                    </div>
                  ) : null}

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Description
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {selected.shortDescription}
                    </p>
                  </div>

                  {selected.verificationUrl ? (
                    <a
                      href={selected.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "w-full"
                      )}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Verify Credential</span>
                    </a>
                  ) : null}

                  <div className="mt-auto flex flex-col gap-2 pt-3 sm:hidden">
                    <a
                      href={selected.publicUrl}
                      download
                      className={cn(
                        buttonVariants({ variant: "primary", size: "sm" }),
                        "w-full"
                      )}
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </aside>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
