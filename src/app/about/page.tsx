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
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800">
                <Image
                  src={profile.aboutPhotoUrl}
                  alt={`${profile.name} professional portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover object-[50%_16%]"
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
              <div className="mt-5 grid grid-cols-2 gap-2">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "sm" }),
                    "w-full"
                  )}
                >
                  View Resume
                </a>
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
                    "col-span-2 w-full"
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

      {/* Curated Personal Photo Gallery */}
      <section className="mt-16 border-t border-slate-200/80 pt-12 dark:border-slate-800/80">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
            Gallery
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Profiles &amp; Snapshots
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Selected personal portraits curated from{" "}
            <code className="font-mono text-xs">src/data/profile.ts</code>.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.photoGallery.map((photo, idx) => (
            <Reveal key={photo.src} delay={idx * 0.06}>
              <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 dark:border-slate-800 dark:bg-[#0f1623]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-200/60 dark:border-slate-800">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-[50%_18%] transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-1 pt-3 pb-1 text-center font-mono text-xs text-slate-600 dark:text-slate-400">
                  {photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
