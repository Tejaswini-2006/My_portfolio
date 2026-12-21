import type { Metadata } from "next";
import { presentations } from "@/data/presentations";
import { SectionHeading } from "@/components/ui/reveal";
import { PresentationsBrowser } from "@/components/presentations/presentations-browser";

export const metadata: Metadata = {
  title: "Presentations",
  description:
    "Hackathon pitch decks, project presentations, technical specifications, and academic seminar slides by Tejaswini Rakhunde.",
};

export default function PresentationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Decks & Slides"
        title="Presentations"
        description="Hackathon pitch decks, project presentations, technical specifications, and seminar documentation — preview PDFs inline or download original PPTX/PDF files. Managed centrally in src/data/presentations.ts."
      />
      <PresentationsBrowser items={presentations} />
    </div>
  );
}
