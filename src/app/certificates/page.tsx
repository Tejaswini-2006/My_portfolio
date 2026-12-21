import type { Metadata } from "next";
import { Suspense } from "react";
import { certificates } from "@/data/certificates";
import { SectionHeading } from "@/components/ui/reveal";
import { CertificatesVault } from "@/components/certificates/certificates-vault";

export const metadata: Metadata = {
  title: "Certificates & Recognition",
  description:
    "Publicly viewable archive of hackathon, internship, workshop, course, technical event, and academic achievement certificates.",
};

export default function CertificatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Verified Credentials"
        title="Certificates & Achievements"
        description="Browse certificates organized by category with instant hover previews. Click any certificate to preview and download directly — no password required."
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
