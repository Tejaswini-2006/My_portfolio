import type { Metadata } from "next";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/reveal";
import { AchievementsTimeline } from "@/components/achievements/achievements-timeline";

export const metadata: Metadata = {
  title: "Achievements & Experience",
  description:
    "Chronological timeline of hackathons, internships, certifications, leadership roles, events, and community initiatives.",
};

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Timeline"
        title="Experience & Achievements"
        description="Verified hackathons, internships, certifications, technical events, volunteering, and academic milestones curated from my resume and certificates."
      />
      <AchievementsTimeline items={achievements} />
    </div>
  );
}
