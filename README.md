# Next-Gen Learning Dashboard

A futuristic, production-grade **Student Dashboard** built with Next.js 14, Supabase, Tailwind CSS, Framer Motion, and Lucide React.

![Dashboard Preview](./public/preview.png)

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework, Server Components, routing |
| **Supabase** | PostgreSQL database + BaaS |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Animations (spring physics, stagger, layout) |
| **Lucide React** | Icon library |
| **TypeScript** | Type safety |

## 🏗️ Architecture

### Server / Client Component Split

The architecture deliberately places data-fetching logic in **Server Components** and interactive UI in **Client Components**:

```
app/page.tsx (Server Component)
  └── Fetches courses from Supabase using the server-side client
  └── Wraps CourseGrid in <Suspense> for streaming
  └── Passes data down to client components as props

components/dashboard/CourseCard.tsx (Client Component)
  └── Receives pre-fetched data as props
  └── Handles Framer Motion animations (requires browser APIs)

components/layout/Sidebar.tsx (Client Component)
  └── Manages collapse state, active nav item
  └── Uses Framer Motion layoutId for nav indicator
```

**Why this split?**
- Server Components run on the server → zero JS bundle cost for data fetching
- Supabase credentials stay server-side → never exposed to the client
- Client Components are isolated to interactive UI only → minimal hydration cost

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> ⚠️ Never commit `.env.local` to version control.

## 🗄️ Database Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Navigate to the SQL Editor

### 2. Run the Schema SQL

```sql
-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read" ON courses FOR SELECT USING (true);

-- Seed data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Server'),
  ('TypeScript Mastery', 88, 'FileCode'),
  ('Database Architecture', 30, 'Database');
```

## 🏃 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Deployment (Vercel)

1. Push your code to a public GitHub repository
2. Import the project on [Vercel](https://vercel.com)
3. Add your environment variables in Vercel Dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## 🎨 Animation Highlights

- **Staggered entrance**: Bento tiles fade in with Y-axis translation, staggered by 100ms each
- **Spring physics**: Card hover uses `{ type: "spring", stiffness: 300, damping: 20 }` for natural feel
- **Layout animation**: Sidebar active indicator uses Framer Motion `layoutId` for smooth snapping
- **Progress bars**: Animate from 0% → actual value on mount using `useInView`
- **Zero layout shifts**: All animations use `transform` and `opacity` exclusively

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Dashboard (Server Component)
│   ├── loading.tsx         # Suspense skeleton
│   └── error.tsx           # Error boundary
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── DashboardLayout.tsx
│   ├── dashboard/
│   │   ├── HeroTile.tsx
│   │   ├── CourseCard.tsx
│   │   ├── CourseGrid.tsx
│   │   ├── ActivityTile.tsx
│   │   └── SkeletonGrid.tsx
│   └── ui/
│       ├── BentoCard.tsx
│       └── AnimatedProgressBar.tsx
├── lib/supabase/
│   ├── server.ts
│   └── client.ts
├── types/index.ts
├── .env.example
└── supabase/schema.sql
```

## ⚡ Challenges & Solutions

1. **Framer Motion + Server Components**: Framer Motion requires browser APIs, so all animated components are Client Components (`"use client"`). Data is fetched server-side and passed as props to avoid prop drilling through server/client boundaries.

2. **Dynamic Icon Rendering**: Lucide icons are resolved at runtime using a lookup map (`iconMap`) keyed by the `icon_name` field from Supabase. This avoids dynamic imports while keeping bundle size manageable.

3. **Zero Layout Shifts**: All hover and entrance animations use `transform: scale()` and `opacity` exclusively. No `width`, `height`, `margin`, or `padding` changes occur during animation.

4. **Skeleton vs Actual Content**: Skeletons mirror the exact dimensions of real cards using the same CSS grid, ensuring zero layout shift when real data replaces the skeleton.
