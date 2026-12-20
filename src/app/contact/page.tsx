import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for internships, collaborations, hackathons, or document vault access.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's Connect"
        description="Whether you're reaching out about an internship opportunity, a hackathon team, an IoT/web collaboration, or requesting access to a protected certificate or academic document — I'd love to hear from you."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <Reveal>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#0f1623]">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Direct Channels
              </h2>
              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:hover:border-teal-400/40"
                >
                  <Mail className="mt-0.5 h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="truncate font-medium text-slate-900 dark:text-white">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:hover:border-teal-400/40"
                >
                  <Linkedin className="mt-0.5 h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="truncate font-medium text-slate-900 dark:text-white">
                      tejaswini-rakhunde-587a8933b
                    </p>
                  </div>
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 transition-colors hover:border-teal-400/50 dark:border-slate-800 dark:hover:border-teal-400/40"
                >
                  <Github className="mt-0.5 h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="truncate font-medium text-slate-900 dark:text-white">
                      github.com/Tejaswini-2006
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 p-3.5 dark:border-slate-800">
                  <MapPin className="mt-0.5 h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="font-medium text-slate-900 dark:text-white">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-teal-200/70 bg-teal-50/70 p-5 text-xs leading-relaxed text-teal-900 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-200">
              <p className="flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Thank you for visiting!
              </p>
              <p className="mt-1.5 opacity-90">
                Always excited to learn, build thoughtful software and hardware
                systems, and connect with mentors, recruiters, and fellow builders.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.06}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
