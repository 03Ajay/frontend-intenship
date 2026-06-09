export default function SkeletonGrid() {
  return (
    <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-border-subtle p-5 flex flex-col gap-4"
          style={{ minHeight: '160px', background: 'rgba(15, 19, 25, 0.85)' }}
          aria-hidden="true"
        >
          {/* Icon + badge row */}
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl skeleton-shimmer" />
            <div className="w-14 h-5 rounded-full skeleton-shimmer" />
          </div>

          {/* Title lines */}
          <div className="space-y-2">
            <div className="w-3/4 h-4 rounded-lg skeleton-shimmer" />
            <div className="w-1/2 h-3 rounded-lg skeleton-shimmer" />
          </div>

          {/* Progress */}
          <div className="mt-auto space-y-2">
            <div className="flex justify-between">
              <div className="w-12 h-3 rounded skeleton-shimmer" />
              <div className="w-8 h-3 rounded skeleton-shimmer" />
            </div>
            <div className="w-full h-1.5 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
