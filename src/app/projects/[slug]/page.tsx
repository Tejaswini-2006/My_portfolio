import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Github,
  Info,
  Layers,
  Lightbulb,
  Target,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to all projects</span>
      </Link>

      {/* Header */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{project.category}</Badge>
          <Badge
            variant={
              project.status === "Completed"
                ? "sky"
                : project.status === "Prototype" || project.status === "In Progress"
                  ? "amber"
                  : "default"
            }
          >
            {project.status}
          </Badge>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {project.year}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {project.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "primary", size: "md" }))}
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>
          ) : (
            <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-400">
              <Github className="h-4 w-4" />
              GitHub link placeholder (editable in src/data/projects.ts)
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "md" }))}
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Deployment</span>
            </a>
          ) : (
            <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-400">
              <ExternalLink className="h-4 w-4" />
              Live demo not yet published
            </span>
          )}
        </div>
      </header>

      {/* Hero Thumbnail */}
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 dark:border-slate-800">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      {project.isPlaceholderLinks ? (
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            This page uses editable placeholder metadata for repository links,
            live deployment URL, and screenshots. Update{" "}
            <code className="font-mono font-semibold">src/data/projects.ts</code>{" "}
            and add images inside{" "}
            <code className="font-mono font-semibold">
              public/images/projects/
            </code>
            .
          </span>
        </div>
      ) : null}

      <div className="mt-12 space-y-10">
        {/* 1. Overview */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            1. Project Overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
            {project.overview}
          </p>
          <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
            Role: {project.role}
          </p>
        </section>

        {/* 2 & 3. Problem & Solution */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
              <Target className="h-5 w-5 text-rose-500" />
              2. Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.problemStatement}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
              <Lightbulb className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              3. Proposed Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.proposedSolution}
            </p>
          </section>
        </div>

        {/* 4 & 5. Features & Stack */}
        <div className="grid gap-6 md:grid-cols-12">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 md:col-span-7 dark:border-slate-800 dark:bg-[#0f1623]">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              4. Key Features
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200/90 bg-white p-6 md:col-span-5 dark:border-slate-800 dark:bg-[#0f1623]">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              5. Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="sky">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        </div>

        {/* 6. System Architecture */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
            <Layers className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            6. System Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {project.architecture.summary}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.architecture.layers.map((layer, index) => (
              <div
                key={layer.name}
                className="relative rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <span className="font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                  LAYER 0{index + 1}
                </span>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {layer.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Contribution, Challenges & Learning Outcomes */}
        {project.contribution ||
        (project.challenges && project.challenges.length > 0) ||
        (project.learningOutcomes && project.learningOutcomes.length > 0) ? (
          <div className="grid gap-6 md:grid-cols-3">
            {project.contribution ? (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  My Contribution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.contribution}
                </p>
              </section>
            ) : null}

            {project.challenges && project.challenges.length > 0 ? (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Challenges Faced
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.learningOutcomes && project.learningOutcomes.length > 0 ? (
              <section className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Learning Outcomes
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.learningOutcomes.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}

        {/* 8. README Content */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
          <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
            <FileCode2 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            7. README Content
          </h2>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-200 dark:border-slate-800">
            {project.readme}
          </pre>
        </section>

        {/* 8. Gallery & Lightbox */}
        <section>
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            8. Screenshots & Gallery
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Click any image to open it in the lightbox viewer.
          </p>
          <div className="mt-4">
            <ProjectGallery title={project.title} items={project.gallery} />
          </div>
        </section>
      </div>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-14 grid gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-2 dark:border-slate-800"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="rounded-xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623]"
          >
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </span>
            <p className="mt-1 font-display font-semibold text-slate-900 dark:text-white">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="rounded-xl border border-slate-200/90 bg-white p-4 text-right transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623]"
          >
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-1 font-display font-semibold text-slate-900 dark:text-white">
              {nextProject.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
