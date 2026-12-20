import type { Metadata } from "next";
import { Suspense } from "react";
import { certificates } from "@/data/certificates";
import { SectionHeading } from "@/components/ui/reveal";
import { CertificatesVault } from "@/components/certificates/certificates-vault";

export const metadata: Metadata = {
  title: "Certificates Vault",
  description:
    "Password-protected digital certificate archive organized by hackathons, internships, workshops, courses, technical events, and achievements.",
};

export default function CertificatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Digital Certificate Vault"
        title="Certificates & Achievements"
        description="Organized into category folders with instant metadata preview on hover and secure server-side password protection for viewing original PDFs and images."
      />
      <Suspense
        fallback={
          <div className="mt-10 h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60" />
        }
      >
        <CertificatesVault items={certificates} />
      </Suspense>
    </div>
  );
}
