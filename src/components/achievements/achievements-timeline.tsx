"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Lock } from "lucide-react";
import type { AchievementItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Hackathon",
  "Internship",
  "Certification",
  "Leadership",
  "Event",
  "Volunteering",
  "Academic",
] as const;

export function AchievementsTimeline({ items }: { items: AchievementItem[] }) {
  const [selected, setSelected] = React.useState<(typeof categories)[number]>("All");

  const filtered =
    selected === "All" ? items : items.filter((item) => item.category === selected);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              selected === cat
                ? "border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950"
                : "border-slate-200 bg-white text-slate-600 hover:border-teal-400/60 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0f1623] dark:text-slate-400 dark:hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No entries found in this category.
        </div>
      ) : (
        <ol className="relative mt-10 space-y-6 border-l border-slate-200 pl-6 sm:pl-8 dark:border-slate-800">
          {filtered.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="relative"
            >
              <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-teal-600 ring-4 ring-teal-500/15 sm:-left-[39px] dark:border-[#080c14] dark:bg-teal-400" />
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0f1623]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="sky">{item.category}</Badge>
                    {item.badge ? (
                      <Badge variant="accent">
                        <Award className="h-3 w-3" />
                        {item.badge}
                      </Badge>
                    ) : null}
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-teal-700 dark:text-teal-400">
                  {item.organization}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                {item.certificateId ? (
                  <Link
                    href={`/certificates?open=${encodeURIComponent(item.certificateId)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>View protected certificate</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ) : null}
              </div>
            </motion.li>
          ))}
        </ol>
      )}
    </div>
  );
}
