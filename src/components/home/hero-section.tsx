"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/70">
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70" />
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-teal-400/15 blur-3xl dark:bg-teal-500/12" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/10" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-3.5 py-1 text-xs font-medium text-teal-800 dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{profile.availability}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white"
          >
            {profile.name}
            <span className="text-teal-700 dark:text-teal-400">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12 }}
            className="mt-3 font-mono text-sm font-medium text-slate-600 dark:text-teal-300/90"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {profile.tagline} {profile.education.yearLabel} at{" "}
            <span className="font-medium text-slate-900 dark:text-white">
              {profile.education.university}
            </span>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/projects"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              <Eye className="h-4 w-4" />
              <span>View Resume</span>
            </a>

            <a
              href={profile.resumeUrl}
              download="Tejaswini_Rakhunde_ATS_Resume.pdf"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <span>Contact Me</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400"
          >
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-teal-300"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-teal-300"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-teal-300"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
            <span className="hidden text-slate-300 sm:inline dark:text-slate-700">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            <div className="glass-panel rounded-3xl p-3 shadow-xl shadow-slate-900/5 dark:shadow-black/40">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900 dark:border-slate-700/60">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name} portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 360px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {profile.fullName}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    NMIET · SPPU · IT Engg.
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  TEIT &apos;28
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
