import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Code2,
  Cpu,
  FileText,
  FolderLock,
  Layout,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { HeroSection } from "@/components/home/hero-section";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { certificates } from "@/data/certificates";
import { achievements } from "@/data/achievements";
import { cn } from "@/lib/utils";

const iconMap = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Award,
};

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const topAchievements = achievements.slice(0, 4);

  return (
    <div>
      <HeroSection />

      {/* Verified Highlights Strip */}
      <section className="border-b border-slate-200/80 bg-white/70 dark:border-slate-800/70 dark:bg-slate-950/40">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {profile.highlights.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.05}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A mix of full-stack web concepts, AI-assisted safety & geospatial ideas, and hands-on embedded/IoT builds."
          />
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
          >
            <span>Explore all {projects.length} projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/50 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0f1623] dark:hover:border-teal-400/40 dark:hover:shadow-black/40"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200/70 bg-slate-950 dark:border-slate-800">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{project.category}</Badge>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-teal-700 dark:text-teal-400">
                    <span>View details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills Snapshot */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 dark:border-slate-800/70 dark:bg-slate-950/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Capabilities"
              title="Technical Stack"
              description="Technologies across software, web engineering, and embedded IoT hardware — editable from a single data module."
            />
            <Link
              href="/skills"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-600 dark:text-teal-400"
            >
              <span>Full skills breakdown</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => {
              const Icon = iconMap[cat.icon];
              return (
                <Reveal key={cat.id} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {cat.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <Badge key={skill.name}>{skill.name}</Badge>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vault & Achievements Preview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Milestones"
              title="Recent Achievements & Events"
              description="Selected entries verified from certificates and resume records."
            />
            <div className="mt-8 space-y-4">
              {topAchievements.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <div className="rounded-xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-teal-400/40 dark:border-slate-800 dark:bg-[#0f1623]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="sky">{item.category}</Badge>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-2 font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-400">
                      {item.organization}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Link
              href="/achievements"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-600 dark:text-teal-400"
            >
              <span>View full achievement timeline</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-teal-200/70 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 p-8 text-white shadow-xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/30">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-teal-300">
                  Credentials &amp; Private Documents
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {certificates.length} Public Certificates &amp; Protected Records
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  All certificates open directly with hover previews and zero
                  password. Confidential academic marksheets stay protected
                  separately inside the server-verified Documents vault.
                </p>

                <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-teal-300" />
                    <span>Certificates: instant public preview &amp; download</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FolderLock className="h-4 w-4 text-teal-300" />
                    <span>Personal documents: server-side password required</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-teal-300" />
                    <span>Supabase Storage private bucket ready for Vercel</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/certificates"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "md" }),
                      "bg-teal-400 text-slate-950 hover:bg-teal-300"
                    )}
                  >
                    <span>Open Certificates</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/documents"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-white/20 px-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    Documents Folder
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
