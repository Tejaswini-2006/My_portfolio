import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { compactProjects } from "@/data/github-catalog";
import { SectionHeading } from "@/components/ui/reveal";
import { ProjectsBrowser } from "@/components/projects/projects-browser";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All 37 GitHub repositories plus hardware/IoT builds by Tejaswini Rakhunde — featuring 12 flagship projects with architecture, screenshots, and verified links.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Engineering Portfolio"
        title="Projects"
        description="Complete index of my 37 verified GitHub repositories (12 featured in depth, 20 compact, 5 experimental/prototypes) plus 5 hands-on IoT & robotics builds."
      />
      <ProjectsBrowser projects={projects} compactProjects={compactProjects} />
    </div>
  );
}
