"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface VaultItemMeta {
  id: string;
  title: string;
  subtitle: string;
  organization?: string;
  date: string;
  category: string;
  description: string;
  achievementType?: string;
  credentialId?: string;
  verificationUrl?: string;
  fileType: "pdf" | "image" | "docx" | "pptx";
  protected: boolean;
  publicUrl?: string;
  passwordHint?: string;
}

interface VaultAccessModalProps {
  item: VaultItemMeta | null;
  initiallyUnlocked: boolean;
  onClose: () => void;
  onUnlocked: (id: string) => void;
  onLockedAll: () => void;
}

export function VaultAccessModal({
  item,
  initiallyUnlocked,
  onClose,
  onUnlocked,
  onLockedAll,
}: VaultAccessModalProps) {
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [unlocked, setUnlocked] = React.useState(false);
  const [zoomed, setZoomed] = React.useState(false);

  React.useEffect(() => {
    setPassword("");
    setShowPassword(false);
    setError(null);
    setZoomed(false);
    if (!item) {
      setUnlocked(false);
    } else {
      setUnlocked(!item.protected || initiallyUnlocked);
    }
  }, [item, initiallyUnlocked]);

  React.useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (!item) return;
    if (!password.trim()) {
      setError("Please enter the vault password.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/vault/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Access denied. Please check the password.");
        return;
      }
      setUnlocked(true);
      setPassword("");
      onUnlocked(item.id);
    } catch {
      setError("Network error while verifying password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLockVault() {
    await fetch("/api/vault/lock", { method: "POST" });
    onLockedAll();
    onClose();
  }

  const fileUrl = item
    ? item.protected
      ? `/api/vault/file/${encodeURIComponent(item.id)}`
      : item.publicUrl || ""
    : "";

  const downloadUrl = item
    ? item.protected
      ? `/api/vault/file/${encodeURIComponent(item.id)}?download=1`
      : item.publicUrl || ""
    : "";

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0c121e]",
              unlocked ? "h-[90vh] max-w-6xl" : "max-w-md"
            )}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 px-4 py-3.5 sm:px-6 dark:border-slate-800">
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Go back"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0">
                  <h2
                    id="vault-modal-title"
                    className="truncate font-display text-sm font-semibold text-slate-900 sm:text-base dark:text-white"
                  >
                    {item.title}
                  </h2>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {unlocked
                      ? item.protected
                        ? "Authorized view · Server-verified session"
                        : "Public document preview"
                      : "Protected document · Server-side verification"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {unlocked && item.protected ? (
                  <button
                    type="button"
                    onClick={handleLockVault}
                    className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Lock Vault</span>
                  </button>
                ) : null}

                {unlocked && downloadUrl ? (
                  <a
                    href={downloadUrl}
                    download
                    className={cn(
                      buttonVariants({ variant: "primary", size: "sm" }),
                      "hidden sm:inline-flex"
                    )}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close viewer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* LOCKED STATE */}
            {!unlocked ? (
              <form onSubmit={handleUnlock} className="space-y-5 p-6">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Password Required
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      This file is protected outside the public folder. Your
                      password is verified securely on the server using salted{" "}
                      <code className="font-mono">scrypt</code> hashing before a
                      short-lived access session is granted.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/60">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {item.subtitle}
                  </p>
                  <p className="mt-1 text-slate-500 dark:text-slate-400">
                    {item.organization ? `${item.organization} · ` : ""}
                    {item.date}
                  </p>
                  {item.passwordHint ? (
                    <p className="mt-1.5 font-mono text-[11px] text-teal-700 dark:text-teal-400">
                      Hint: {item.passwordHint}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="vault-password-input"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Access Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="vault-password-input"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoFocus
                      autoComplete="current-password"
                      placeholder="Enter document password"
                      className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                  >
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                ) : null}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <Button type="button" variant="outline" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        <span>Unlock Document</span>
                      </>
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              /* UNLOCKED DOCUMENT VIEWER */
              <div className="grid flex-1 overflow-hidden lg:grid-cols-12">
                <div className="relative flex flex-1 flex-col overflow-hidden bg-slate-100 lg:col-span-9 dark:bg-slate-950">
                  {item.fileType === "image" ? (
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
                            src={fileUrl}
                            alt={item.title}
                            className={cn(
                              "rounded-lg shadow-lg transition-all duration-200",
                              zoomed
                                ? "max-w-none w-[150%]"
                                : "max-h-[72vh] w-auto max-w-full object-contain"
                            )}
                          />
                        </div>
                      </div>
                    </>
                  ) : item.fileType === "pdf" ? (
                    <iframe
                      src={fileUrl}
                      title={item.title}
                      className="h-full w-full flex-1 bg-white"
                    />
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                      <FileText className="h-12 w-12 text-slate-400" />
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Inline preview is unavailable for this file format. Use
                        the download button to open it.
                      </p>
                      <a
                        href={downloadUrl}
                        download
                        className={cn(buttonVariants({ variant: "primary" }))}
                      >
                        <Download className="h-4 w-4" />
                        Download File
                      </a>
                    </div>
                  )}
                </div>

                {/* Metadata Sidebar */}
                <aside className="flex flex-col gap-4 overflow-y-auto border-t border-slate-200/80 bg-white p-5 lg:col-span-3 lg:border-l lg:border-t-0 dark:border-slate-800 dark:bg-[#0f1623]">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="accent">{item.category}</Badge>
                    {item.achievementType ? (
                      <Badge variant="sky">{item.achievementType}</Badge>
                    ) : null}
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Event / Document
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {item.subtitle}
                    </p>
                  </div>

                  {item.organization ? (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Organization
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {item.organization}
                      </p>
                    </div>
                  ) : null}

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Date
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-700 dark:text-slate-300">
                      {item.date}
                    </p>
                  </div>

                  {item.credentialId ? (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Credential ID
                      </p>
                      <p className="mt-1 break-all font-mono text-xs text-teal-700 dark:text-teal-300">
                        {item.credentialId}
                      </p>
                    </div>
                  ) : null}

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Summary
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  {item.verificationUrl ? (
                    <a
                      href={item.verificationUrl}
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

                  <div className="mt-auto flex flex-col gap-2 pt-3">
                    {downloadUrl ? (
                      <a
                        href={downloadUrl}
                        download
                        className={cn(
                          buttonVariants({ variant: "primary", size: "sm" }),
                          "w-full sm:hidden"
                        )}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </a>
                    ) : null}
                    {item.protected ? (
                      <button
                        type="button"
                        onClick={handleLockVault}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full sm:hidden"
                        )}
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Lock Vault</span>
                      </button>
                    ) : null}
                  </div>
                </aside>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
