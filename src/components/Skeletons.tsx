export function ProductSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" aria-busy="true" aria-label="Loading parts">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="bg-white rounded-2xl p-3 md:p-0 overflow-hidden shadow-[var(--shadow-card)] animate-pulse">
          {/* Mobile row skeleton */}
          <div className="flex md:hidden gap-3.5 items-center">
            <div className="w-[104px] h-[104px] rounded-xl bg-slate-200 shrink-0" />
            <div className="flex-1 space-y-2.5">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-4 w-full rounded bg-slate-200" />
              <div className="h-3 w-2/3 rounded bg-slate-200" />
              <div className="flex justify-between items-center pt-1">
                <div className="h-5 w-20 rounded bg-slate-200" />
                <div className="h-9 w-16 rounded-xl bg-slate-200" />
              </div>
            </div>
          </div>

          {/* Desktop card skeleton */}
          <div className="hidden md:block">
            <div className="aspect-[4/3] w-full bg-slate-200" />
            <div className="p-4 space-y-3">
              <div className="h-3 w-28 rounded bg-slate-200" />
              <div className="h-4 w-full rounded bg-slate-200" />
              <div className="h-3 w-1/2 rounded bg-slate-200" />
              <div className="pt-3 flex justify-between items-end">
                <div className="space-y-1.5">
                  <div className="h-5 w-24 rounded bg-slate-200" />
                  <div className="h-3 w-16 rounded bg-slate-200" />
                </div>
                <div className="h-10 w-20 rounded-xl bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
