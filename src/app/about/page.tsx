import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  MapPin,
  Target,
  Users,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Me",
  description: `Learn about ${profile.name}, ${profile.education.yearLabel} IT Engineering student at ${profile.education.university}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About Me"
        title={`Hello, I'm ${profile.name}.`}
        description={profile.shortBio}
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#0f1623]">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name} portrait placeholder`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 space-y-2 px-1 text-sm">
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {profile.fullName}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                  {profile.location}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <GraduationCap className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                  {profile.education.yearLabel} · {profile.education.expectedGraduation}
                </p>
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href={profile.resumeUrl}
                  download="Tejaswini_Rakhunde_ATS_Resume.pdf"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "sm" }),
                    "w-full"
                  )}
                >
                  Download Resume
                </a>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full"
                  )}
                >
                  Contact
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-10 lg:col-span-8">
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                <Compass className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                Development Journey
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                {profile.longBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <Badge key={interest} variant="accent">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0f1623]">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                <GraduationCap className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                Education
              </h3>
              <div className="mt-5 space-y-4">
                {profile.education.history.map((edu) => (
                  <div
                    key={edu.level}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-slate-900 dark:text-white">
                        {edu.level}
                      </h4>
                      <Badge>{edu.year}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {edu.location}
                      {edu.note ? ` · ${edu.note}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  <Target className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                  Goals & Focus
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {profile.goals.map((goal) => (
                    <li key={goal} className="flex items-start gap-2.5">
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  <Users className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                  Leadership & Communities
                </h3>
                <ul className="mt-4 space-y-3">
                  {profile.leadership.map((item) => (
                    <li
                      key={`${item.role}-${item.organization}`}
                      className="rounded-lg border border-slate-200/70 p-3 dark:border-slate-800/80"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.role}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {item.organization}
                        {item.period ? ` · ${item.period}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
