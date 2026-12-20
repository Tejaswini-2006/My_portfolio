import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[68vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-400/12 dark:text-teal-300">
        <Compass className="h-7 w-7" />
      </span>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-teal-700 dark:text-teal-400">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        The page you&apos;re looking for may have moved or is not available. Let&apos;s
        head back to the portfolio.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "primary", size: "md" }))}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "outline", size: "md" }))}
        >
          Browse Projects
        </Link>
      </div>
    </div>
  );
}
