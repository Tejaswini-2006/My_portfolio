"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Folder,
  Grid,
  Image as ImageIcon,
  Info,
  List,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import type { CertificateItem, VaultMode } from "@/types/portfolio";
import { certificateCategories, certificateYears } from "@/data/certificates";
import { Badge } from "@/components/ui/badge";
import {
  VaultAccessModal,
  type VaultItemMeta,
} from "@/components/vault/vault-access-modal";
import { cn, formatCategoryLabel } from "@/lib/utils";

function toVaultMeta(cert: CertificateItem): VaultItemMeta {
  return {
    id: cert.id,
    title: cert.title,
    subtitle: cert.eventName,
    organization: cert.organization,
    date: cert.date,
    category: formatCategoryLabel(cert.category),
    description: cert.shortDescription,
    achievementType: cert.achievementType,
    credentialId: cert.credentialId,
    verificationUrl: cert.verificationUrl,
    fileType: cert.fileType,
    protected: cert.protected,
    passwordHint: cert.passwordHint,
  };
}

export function CertificatesVault({ items }: { items: CertificateItem[] }) {
  const searchParams = useSearchParams();
  const [category, setCategory] = React.useState<string>("all");
  const [year, setYear] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [mobileInfoId, setMobileInfoId] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<CertificateItem | null>(null);

  const [vaultMode, setVaultMode] = React.useState<VaultMode | null>(null);
  const [unlockedIds, setUnlockedIds] = React.useState<Set<string>>(new Set());

  React.useEffect(() => {
    fetch("/api/vault/status")
      .then((res) => res.json())
      .then((data) => {
        setVaultMode(data.mode as VaultMode);
        if (Array.isArray(data.unlockedIds)) {
          setUnlockedIds(new Set(data.unlockedIds));
        }
      })
      .catch(() => setVaultMode("unconfigured"));
  }, []);

  React.useEffect(() => {
    const openId = searchParams.get("open");
    if (openId) {
      const match = items.find((c) => c.id === openId);
      if (match) setSelected(match);
    }
  }, [searchParams, items]);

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
      {/* Security Status Banner */}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 text-xs",
          vaultMode === "unconfigured"
            ? "border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200"
            : "border-teal-200/80 bg-teal-50/70 text-teal-900 dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-200"
        )}
      >
        <div className="flex items-start gap-2.5">
          {vaultMode === "unconfigured" ? (
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <div>
            <p className="font-semibold">
              {vaultMode === "supabase"
                ? "Protected via Supabase Storage Private Bucket & Signed URLs"
                : vaultMode === "local"
                  ? "Protected via Local Private Vault & Server-Side scrypt Verification"
                  : vaultMode === "unconfigured"
                    ? "Vault Password Not Configured Yet"
                    : "Checking server-side vault status..."}
            </p>
            <p className="mt-0.5 opacity-85">
              {vaultMode === "unconfigured"
                ? "Set VAULT_PASSWORD_HASH and VAULT_SESSION_SECRET in .env.local (run `npm run vault:hash -- \"YourPassword\"`). Originals are never stored in public/."
                : "Original certificate PDFs & images live outside public/. Hover a card (or tap info on mobile) to preview metadata, and click to unlock."}
            </p>
          </div>
        </div>

        {unlockedIds.size > 0 ? (
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/vault/lock", { method: "POST" });
              setUnlockedIds(new Set());
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 px-3 py-1.5 font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Lock Session ({unlockedIds.size})</span>
          </button>
        ) : null}
      </div>

      {/* Category Folder Tabs */}
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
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
                    active
                      ? "text-teal-300"
                      : "text-teal-600 dark:text-teal-400"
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
          private-vault/{activeCategoryObj?.folder ?? "certificates/"}
        </p>
        <p className="font-mono">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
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
            const isUnlocked = unlockedIds.has(cert.id);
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
                      <Badge variant={cert.achievementType === "Shortlisted" || cert.achievementType === "Recommendation" ? "accent" : "default"}>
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
                      {isUnlocked ? (
                        <Unlock
                          className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                          aria-label="Unlocked"
                        />
                      ) : (
                        <Lock
                          className="h-4 w-4 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400"
                          aria-label="Password protected"
                        />
                      )}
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

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 mt-4 text-[11px] font-mono text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    <span>{cert.date}</span>
                    <span className="uppercase">
                      {cert.fileType}
                      {isUnlocked ? " · Open" : " · Locked"}
                    </span>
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
                      className="pointer-events-none absolute left-2 right-2 bottom-[calc(100%+8px)] z-30 rounded-xl border border-slate-200 bg-white/95 p-3.5 text-xs shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95"
                    >
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        {cert.achievementType} · {formatCategoryLabel(cert.category)}
                      </p>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                        {cert.eventName}
                      </p>
                      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {cert.organization}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Date: {cert.date}
                        {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""}
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-300">
                        {cert.shortDescription}
                      </p>
                      <p className="mt-2 font-mono text-[10px] text-teal-700 dark:text-teal-300">
                        Click card to unlock &amp; view {cert.fileType.toUpperCase()}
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
          {filtered.map((cert) => {
            const isUnlocked = unlockedIds.has(cert.id);
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelected(cert)}
                onMouseEnter={() => setHoveredId(cert.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex w-full flex-col gap-2 p-4 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-900/60"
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

                <div className="flex shrink-0 items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>{cert.date}</span>
                  <span className="uppercase">{cert.fileType}</span>
                  {isUnlocked ? (
                    <Unlock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Lock className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <VaultAccessModal
        item={selected ? toVaultMeta(selected) : null}
        initiallyUnlocked={selected ? unlockedIds.has(selected.id) : false}
        onClose={() => setSelected(null)}
        onUnlocked={(id) =>
          setUnlockedIds((prev) => new Set(prev).add(id))
        }
        onLockedAll={() => setUnlockedIds(new Set())}
      />
    </div>
  );
}
