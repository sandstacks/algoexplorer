export function Loader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-yellow-400" />
      <p className="text-sm font-medium text-slate-500">Loading…</p>
    </div>
  );
}

export function LoaderSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="flex h-48 animate-pulse flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
        >
          <div className="mb-4 flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-slate-800" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-3/4 rounded bg-slate-800" />
              <div className="h-3 w-1/4 rounded bg-slate-800" />
            </div>
          </div>
          <div className="mb-6 space-y-2">
            <div className="h-3 w-full rounded bg-slate-800" />
            <div className="h-3 w-2/3 rounded bg-slate-800" />
          </div>
          <div className="mt-auto flex gap-4 border-t border-slate-800/50 pt-6">
            <div className="h-4 w-12 rounded bg-slate-800" />
            <div className="h-4 w-10 rounded bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
