import Link from "next/link";
import { Github, Linkedin, Mail, MapPin, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-[#080c14]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white dark:bg-teal-400 dark:text-slate-950">
                TR
              </span>
              <span className="font-display">{profile.name}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                Protected server-side document vault
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-teal-700 dark:hover:text-teal-400">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/presentations" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Presentations
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Achievements
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Records & Connect
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/certificates" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Certificates Vault
                </Link>
              </li>
              <li>
                <Link href="/documents" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Documents Folder
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-700 dark:hover:text-teal-400">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-teal-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-teal-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-teal-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-500">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js,
            TypeScript & Tailwind CSS.
          </p>
          <p className="font-mono">
            TEIT · SPPU · Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
