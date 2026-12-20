export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-10 w-72 rounded-lg bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-5 w-full max-w-xl rounded bg-slate-200/80 dark:bg-slate-800/80" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-64 rounded-2xl border border-slate-200/70 bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60"
          />
        ))}
      </div>
    </div>
  );
}
