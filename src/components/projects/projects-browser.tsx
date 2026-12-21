"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  ExternalLink,
  FlaskConical,
  Github,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type { CompactProjectItem, ProjectItem } from "@/types/portfolio";
import { projectCategories } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProjectsBrowserProps {
  projects: ProjectItem[];
  compactProjects: CompactProjectItem[];
}

export function ProjectsBrowser({
  projects,
  compactProjects,
}: ProjectsBrowserProps) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("All");
  const [techFilter, setTechFilter] = React.useState<string>("All");

  const allTechs = React.useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    compactProjects.forEach((p) => p.technologies.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [projects, compactProjects]);

  const q = query.trim().toLowerCase();

  const matches = React.useCallback(
    (item: {
      title: string;
      description: string;
      category: string;
      technologies: string[];
      repoName?: string;
    }) => {
      const catOk = category === "All" || item.category === category;
      const techOk =
        techFilter === "All" || item.technologies.includes(techFilter);
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.repoName?.toLowerCase().includes(q) ?? false) ||
        item.technologies.some((t) => t.toLowerCase().includes(q));
      return catOk && techOk && qOk;
    },
    [category, techFilter, q]
  );

  const featured = React.useMemo(
    () =>
      projects.filter(
        (p) =>
          p.featured &&
          matches({
            title: p.title,
            description: p.shortDescription,
            category: p.category,
            technologies: p.technologies,
            repoName: p.repoName,
          })
      ),
    [projects, matches]
  );

  const hardware = React.useMemo(
    () =>
      projects.filter(
        (p) =>
          !p.featured &&
          matches({
            title: p.title,
            description: p.shortDescription,
            category: p.category,
            technologies: p.technologies,
            repoName: p.repoName,
          })
      ),
    [projects, matches]
  );

  const otherRepos = React.useMemo(
    () =>
      compactProjects.filter(
        (p) =>
          p.tier === "other" &&
          matches({
            title: p.title,
            description: p.description,
            category: p.category,
            technologies: p.technologies,
            repoName: p.repoName,
          })
      ),
    [compactProjects, matches]
  );

  const experimentalRepos = React.useMemo(
    () =>
      compactProjects.filter(
        (p) =>
          p.tier === "experimental" &&
          matches({
            title: p.title,
            description: p.description,
            category: p.category,
            technologies: p.technologies,
            repoName: p.repoName,
          })
      ),
    [compactProjects, matches]
  );

  const totalShown =
    featured.length + hardware.length + otherRepos.length + experimentalRepos.length;
  const totalAll = projects.length + compactProjects.length;

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setTechFilter("All");
  };

  return (
    <div className="mt-10 space-y-12">
      {/* Unified Search & Filters */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-[#0f1623]">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search featured, GitHub repos, hardware builds, or technologies..."
              aria-label="Search projects"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="relative flex items-center gap-2 md:col-span-5">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400" />
            <select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              aria-label="Filter by technology"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {allTechs.map((tech) => (
                <option key={tech} value={tech}>
                  {tech === "All" ? "All Technologies" : tech}
                </option>
              ))}
            </select>
            {query || category !== "All" || techFilter !== "All" ? (
              <button
                type="button"
                onClick={clearFilters}
                aria-label="Clear filters"
                className="inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                category === cat
                  ? "border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400/60 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
          Showing {totalShown} of {totalAll} entries ({featured.length} featured ·{" "}
          {hardware.length} hardware · {otherRepos.length} repositories ·{" "}
          {experimentalRepos.length} experimental/prototypes)
        </p>
      </div>

      {totalShown === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-14 text-center dark:border-slate-700">
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            No matching projects
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search or selecting another category or technology.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mt-4")}
          >
            Reset Filters
          </button>
        </div>
      ) : null}

      {/* SECTION A: Featured Projects */}
      {featured.length > 0 ? (
        <section>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <Badge variant="accent">{featured.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Flagship AI/ML, full-stack, mobile, and hackathon repositories with
            full architecture notes and verified GitHub links.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1623] dark:hover:border-teal-400/40 dark:hover:shadow-black/40"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative aspect-[16/9] overflow-hidden border-b border-slate-200/70 bg-slate-950 dark:border-slate-800"
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="accent">{project.category}</Badge>
                    <Badge variant={project.status === "Completed" ? "sky" : "amber"}>
                      {project.status}
                    </Badge>
                  </div>

                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                      {project.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                    {project.technologies.length > 4 ? (
                      <Badge>+{project.technologies.length - 4}</Badge>
                    ) : null}
                  </div>

                  <div className="mt-auto mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <Link
                      href={`/projects/${project.slug}`}
                      className={cn(
                        buttonVariants({ variant: "primary", size: "sm" }),
                        "flex-1"
                      )}
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className={cn(buttonVariants({ variant: "secondary", size: "icon" }))}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION B: Hardware, IoT & Robotics Builds */}
      {hardware.length > 0 ? (
        <section>
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Hardware, IoT &amp; Robotics Builds
            </h2>
            <Badge variant="sky">{hardware.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Hands-on embedded systems and robotics prototypes built with Arduino,
            ESP32, and ESP8266.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {hardware.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all hover:-translate-y-0.5 hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623]"
              >
                <div className="relative aspect-[16/9] border-b border-slate-200/70 bg-slate-950 dark:border-slate-800">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="sky">{project.category}</Badge>
                    <span className="font-mono text-xs text-slate-500">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>
                  <div className="mt-auto mt-3 flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION C: All Other GitHub Projects (Compact Gallery) */}
      {otherRepos.length > 0 ? (
        <section>
          <div className="flex items-center gap-2">
            <Github className="h-5 w-5 text-slate-700 dark:text-teal-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              All Other GitHub Projects
            </h2>
            <Badge>{otherRepos.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Every remaining repository from{" "}
            <a
              href="https://github.com/Tejaswini-2006"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal-700 underline underline-offset-2 dark:text-teal-400"
            >
              github.com/Tejaswini-2006
            </a>{" "}
            presented compactly with verified links.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherRepos.map((repo) => (
              <article
                key={repo.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:bg-[#0f1623]"
              >
                <div className="flex items-start justify-between gap-2">
                  <Badge>{repo.category}</Badge>
                  <span className="font-mono text-[10px] text-slate-400">
                    {repo.repoName}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {repo.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {repo.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {repo.technologies.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="mt-auto mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800/80">
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "flex-1"
                    )}
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  {repo.liveUrl ? (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION D: Experimental, Client Demos & In-Progress */}
      {experimentalRepos.length > 0 ? (
        <section>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Experimental, Prototypes &amp; In Progress
            </h2>
            <Badge variant="amber">{experimentalRepos.length}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Repositories explicitly labeled as client-side demos, early
            prototypes, or research-only concepts — not production-ready apps.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {experimentalRepos.map((repo) => (
              <article
                key={repo.id}
                className="flex h-full flex-col rounded-2xl border border-amber-200/70 bg-amber-50/30 p-5 dark:border-amber-400/20 dark:bg-amber-400/5"
              >
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="amber">{repo.statusLabel}</Badge>
                  <span className="font-mono text-[10px] text-slate-500">
                    {repo.repoName}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {repo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {repo.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {repo.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <div className="mt-auto mt-4 border-t border-amber-200/60 pt-3 dark:border-amber-400/15">
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-full"
                    )}
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
