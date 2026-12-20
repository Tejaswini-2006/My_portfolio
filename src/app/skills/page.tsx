import type { Metadata } from "next";
import { Code2, Cpu, Layout, Server, Sparkles, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Programming languages, frontend/backend web development, hardware & IoT platforms, and engineering tools used by Tejaswini Rakhunde.",
};

const iconMap = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Sparkles,
};

const levelStyles = {
  Core: "accent" as const,
  Proficient: "sky" as const,
  Intermediate: "default" as const,
  Exploring: "amber" as const,
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Skills & Stack"
        title="Technical Skills"
        description="Organized by domain — strictly reflecting languages, frameworks, hardware platforms, and developer tools I have learned or actively used. Fully editable in src/data/skills.ts."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, idx) => {
          const Icon = iconMap[category.icon];
          return (
            <Reveal
              key={category.id}
              delay={idx * 0.06}
              className={idx === skillCategories.length - 1 ? "md:col-span-2" : ""}
            >
              <section className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-teal-400/40 dark:border-slate-800/90 dark:bg-slate-900/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                        <Badge variant={levelStyles[skill.level]}>
                          {skill.level}
                        </Badge>
                      </div>
                      {skill.note ? (
                        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                          {skill.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
