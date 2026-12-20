import type { Metadata } from "next";
import { documents } from "@/data/documents";
import { SectionHeading } from "@/components/ui/reveal";
import { DocumentsVault } from "@/components/documents/documents-vault";

export const metadata: Metadata = {
  title: "Documents",
  description:
    "Organized portfolio documents including public resume and password-protected academic records.",
};

export default function DocumentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Document Archive"
        title="Documents"
        description="Organized folders for Resume, Academic records, Project Reports, Research Papers, and Presentations. Protected documents require server-side password verification prior to preview or download."
      />
      <DocumentsVault items={documents} />
    </div>
  );
}
