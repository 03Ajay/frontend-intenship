import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import type { Course } from '@/types';
import DashboardLayout from '@/components/layout/DashboardLayout';
import HeroTile from '@/components/dashboard/HeroTile';
import CourseGrid from '@/components/dashboard/CourseGrid';
import ActivityTile from '@/components/dashboard/ActivityTile';
import SkeletonGrid from '@/components/dashboard/SkeletonGrid';
import StatsRow from '@/components/dashboard/StatsRow';

// Fallback mock data — used when Supabase is not yet configured
const MOCK_COURSES: Course[] = [
  {
    id: 'mock-1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-2',
    title: 'System Design Fundamentals',
    progress: 42,
    icon_name: 'Server',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-3',
    title: 'TypeScript Mastery',
    progress: 88,
    icon_name: 'FileCode',
    created_at: new Date().toISOString(),
  },
  {
    id: 'mock-4',
    title: 'Database Architecture',
    progress: 30,
    icon_name: 'Database',
    created_at: new Date().toISOString(),
  },
];

// Detect if Supabase env vars are real (not placeholder values)
function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
  return (
    url.startsWith('https://') &&
    !url.includes('your-project') &&
    key.length > 20 &&
    !key.includes('your-anon')
  );
}

// Server Component — fetches courses directly from Supabase
async function CoursesSection() {
  // Show mock data immediately if Supabase hasn't been configured yet
  if (!isSupabaseConfigured()) {
    return (
      <>
        <div className="col-span-full">
          <div className="flex items-center gap-2 px-1 mb-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <span className="text-xs text-amber-400 font-medium">
              ⚠️ Showing mock data — add your Supabase credentials to{' '}
              <code className="font-mono bg-amber-500/10 px-1 rounded">.env.local</code> to load live data.
            </span>
          </div>
        </div>
        <CourseGrid courses={MOCK_COURSES} />
      </>
    );
  }

  try {
    const supabase = createClient();

    const { data: courses, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase error:', error);
      // Fall back to mock data on DB errors (e.g. table not found)
      return <CourseGrid courses={MOCK_COURSES} />;
    }

    return <CourseGrid courses={(courses as Course[]) ?? MOCK_COURSES} />;
  } catch (err) {
    // Network errors (e.g. wrong URL, no internet) — show mock data gracefully
    console.error('Supabase fetch failed:', err);
    return <CourseGrid courses={MOCK_COURSES} />;
  }
}

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <section
        className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto"
        aria-label="Student Dashboard"
      >
        {/* Page header */}
        <header className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-text-muted tracking-widest uppercase">
              Dashboard
            </span>
            <div className="flex-1 h-px bg-border-subtle" />
          </div>
        </header>

        {/* Bento Grid */}
        <div className="bento-grid">
          {/* Hero Tile — spans 2 cols on desktop */}
          <HeroTile name="Alex" streak={12} />

          {/* Stats Row */}
          <StatsRow />

          {/* Section label for courses */}
          <div className="col-span-full flex items-center gap-3 mt-2">
            <h2 className="text-sm font-semibold text-text-secondary whitespace-nowrap">
              Active Courses
            </h2>
            <div className="flex-1 h-px bg-border-subtle" />
            <span className="text-xs text-text-muted">
              {isSupabaseConfigured() ? 'Live from Supabase ↓' : 'Mock data ↓'}
            </span>
          </div>

          {/* Course grid — wrapped in Suspense for streaming */}
          <Suspense fallback={<SkeletonGrid />}>
            <CoursesSection />
          </Suspense>

          {/* Activity tile */}
          <div className="col-span-full">
            <ActivityTile />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center">
          <p className="text-xs text-text-muted">
            Next-Gen Learning Platform &bull; Built with Next.js, Supabase &amp; Framer Motion
          </p>
        </footer>
      </section>
    </DashboardLayout>
  );
}
