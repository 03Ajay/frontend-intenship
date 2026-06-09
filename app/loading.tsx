import DashboardLayout from '@/components/layout/DashboardLayout';
import SkeletonGrid from '@/components/dashboard/SkeletonGrid';

export default function Loading() {
  return (
    <DashboardLayout>
      <section className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
        {/* Hero skeleton */}
        <div
          className="rounded-2xl border border-border-subtle p-6 sm:p-8 mb-4"
          style={{ background: 'rgba(15, 19, 25, 0.85)', minHeight: '180px' }}
          aria-hidden="true"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-3">
              <div className="w-24 h-4 rounded skeleton-shimmer" />
              <div className="w-64 h-8 rounded-xl skeleton-shimmer" />
              <div className="w-48 h-4 rounded skeleton-shimmer" />
              <div className="flex gap-2 mt-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-20 h-6 rounded-full skeleton-shimmer" />
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-24 h-20 rounded-2xl skeleton-shimmer" />
              <div className="w-24 h-20 rounded-2xl skeleton-shimmer" />
            </div>
          </div>
        </div>

        {/* Section label skeleton */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-32 h-5 rounded skeleton-shimmer" />
          <div className="flex-1 h-px bg-border-subtle" />
        </div>

        {/* Course skeletons */}
        <SkeletonGrid />

        {/* Activity skeleton */}
        <div
          className="mt-4 rounded-2xl border border-border-subtle p-6"
          style={{ background: 'rgba(15, 19, 25, 0.85)', minHeight: '200px' }}
          aria-hidden="true"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl skeleton-shimmer" />
            <div className="space-y-2">
              <div className="w-32 h-4 rounded skeleton-shimmer" />
              <div className="w-20 h-3 rounded skeleton-shimmer" />
            </div>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-1">
                {Array.from({ length: 7 }).map((_, j) => (
                  <div key={j} className="w-2.5 h-2.5 rounded-[2px] skeleton-shimmer" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}
