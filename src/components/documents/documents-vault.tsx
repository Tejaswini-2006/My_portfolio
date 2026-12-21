"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Eye,
  FileText,
  Folder,
  Image as ImageIcon,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import type { DocumentItem, VaultMode } from "@/types/portfolio";
import { documentCategories } from "@/data/documents";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  VaultAccessModal,
  type VaultItemMeta,
} from "@/components/vault/vault-access-modal";
import { cn } from "@/lib/utils";

function toVaultMeta(doc: DocumentItem): VaultItemMeta {
  return {
    id: doc.id,
    title: doc.title,
    subtitle: `${doc.category} Document`,
    date: doc.uploadDate,
    category: doc.category,
    description: doc.description,
    fileType: doc.fileType,
    protected: doc.protected,
    publicUrl: doc.publicUrl,
    passwordHint: doc.passwordHint,
  };
}

export function DocumentsVault({ items }: { items: DocumentItem[] }) {
  const [category, setCategory] = React.useState<"All" | DocumentItem["category"]>("All");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<DocumentItem | null>(null);
  const [unlockedIds, setUnlockedIds] = React.useState<Set<string>>(new Set());
  const [vaultMode, setVaultMode] = React.useState<VaultMode | null>(null);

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

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((doc) => {
      const matchesCat = category === "All" || doc.category === category;
      const matchesQ =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [items, category, query]);

  return (
    <div className="mt-10 space-y-6">
      {/* Personal Documents Protection Banner */}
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
                ? "Personal Documents Protected via Private Supabase Storage"
                : vaultMode === "local"
                  ? "Personal Documents Protected via Server-Side Password Verification"
                  : vaultMode === "unconfigured"
                    ? "Personal Documents Password Not Configured Yet"
                    : "Checking document vault status..."}
            </p>
            <p className="mt-0.5 opacity-85">
              {vaultMode === "unconfigured"
                ? "Set VAULT_PASSWORD in .env.local (or Vercel Environment Variables). Certificates remain publicly viewable without a password."
                : "Resume is public; marksheets and confidential records stay outside public/ and require password verification."}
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

      {/* Folder Tabs */}
      <div className="flex flex-wrap gap-2">
        {documentCategories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
                active
                  ? "border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-700 hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623] dark:text-slate-300"
              )}
            >
              <Folder className="h-3.5 w-3.5" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search documents by title, folder, or description..."
          aria-label="Search documents"
          className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-[#0f1623] dark:text-slate-100"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No documents match your filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((doc) => {
            const isUnlocked = !doc.protected || unlockedIds.has(doc.id);
            return (
              <div
                key={doc.id}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
                      {doc.fileType === "image" ? (
                        <ImageIcon className="h-5 w-5" />
                      ) : (
                        <FileText className="h-5 w-5" />
                      )}
                    </span>
                    <div>
                      <Badge variant="default">{doc.category}</Badge>
                    </div>
                  </div>

                  {doc.isPlaceholder ? (
                    <Badge variant="amber">Placeholder</Badge>
                  ) : doc.protected ? (
                    isUnlocked ? (
                      <Badge variant="accent">
                        <Unlock className="h-3 w-3" />
                        Unlocked
                      </Badge>
                    ) : (
                      <Badge variant="rose">
                        <Lock className="h-3 w-3" />
                        Protected
                      </Badge>
                    )
                  ) : (
                    <Badge variant="sky">Public</Badge>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {doc.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {doc.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 mt-5 dark:border-slate-800">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {doc.uploadDate}
                  </span>

                  {doc.isPlaceholder ? (
                    doc.id === "presentations-placeholder" ? (
                      <Link
                        href="/presentations"
                        className={cn(
                          buttonVariants({ variant: "primary", size: "sm" })
                        )}
                      >
                        <span>Open Presentations</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="text-xs italic text-slate-400">
                        Ready for upload
                      </span>
                    )
                  ) : (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant={doc.protected && !isUnlocked ? "primary" : "secondary"}
                        onClick={() => setSelected(doc)}
                      >
                        {doc.protected && !isUnlocked ? (
                          <>
                            <Lock className="h-3.5 w-3.5" />
                            <span>Unlock &amp; View</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </>
                        )}
                      </Button>

                      {!doc.protected && doc.publicUrl ? (
                        <a
                          href={doc.publicUrl}
                          download
                          className={cn(
                            buttonVariants({ variant: "primary", size: "sm" })
                          )}
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </a>
                      ) : isUnlocked ? (
                        <a
                          href={`/api/vault/file/${encodeURIComponent(doc.id)}?download=1`}
                          download
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" })
                          )}
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <VaultAccessModal
        item={selected ? toVaultMeta(selected) : null}
        initiallyUnlocked={
          selected ? !selected.protected || unlockedIds.has(selected.id) : false
        }
        onClose={() => setSelected(null)}
        onUnlocked={(id) =>
          setUnlockedIds((prev) => new Set(prev).add(id))
        }
        onLockedAll={() => setUnlockedIds(new Set())}
      />
    </div>
  );
}
