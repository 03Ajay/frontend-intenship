-- ============================================
-- Next-Gen Learning Dashboard — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================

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

-- Allow public read access (no auth required for this demo)
CREATE POLICY "Allow public read access" ON courses
  FOR SELECT USING (true);

-- Seed with mock data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Server'),
  ('TypeScript Mastery', 88, 'FileCode'),
  ('Database Architecture', 30, 'Database')
ON CONFLICT DO NOTHING;
