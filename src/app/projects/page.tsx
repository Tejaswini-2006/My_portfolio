import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/reveal";
import { ProjectsBrowser } from "@/components/projects/projects-browser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack web apps, AI/ML concepts, IoT prototypes, and robotics builds by Tejaswini Rakhunde.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Engineering Portfolio"
        title="Projects"
        description="Search and filter projects across Full Stack, AI/ML, IoT & Embedded, Robotics, Civic Tech, and Mobile. Placeholder links are explicitly labeled until repositories are published."
      />
      <ProjectsBrowser projects={projects} />
    </div>
  );
}
