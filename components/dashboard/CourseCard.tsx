'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  FileCode,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Lock,
  Layers,
  Terminal,
  Zap,
  BarChart,
  LucideIcon,
} from 'lucide-react';
import type { Course } from '@/types';
import BentoCard from '@/components/ui/BentoCard';
import AnimatedProgressBar from '@/components/ui/AnimatedProgressBar';

// Icon lookup map — avoids dynamic imports while keeping bundle lean
const iconMap: Record<string, LucideIcon> = {
  Code2,
  Server,
  FileCode,
  Database,
  BookOpen,
  Cpu,
  Globe,
  Lock,
  Layers,
  Terminal,
  Zap,
  BarChart,
};

// Color palettes per course index
const cardPalettes = [
  {
    glow: 'blue' as const,
    iconBg: 'bg-blue-500/15',
    iconColor: 'text-blue-400',
    accent: 'from-blue-500/8',
    dot: 'bg-blue-400',
  },
  {
    glow: 'purple' as const,
    iconBg: 'bg-purple-500/15',
    iconColor: 'text-purple-400',
    accent: 'from-purple-500/8',
    dot: 'bg-purple-400',
  },
  {
    glow: 'cyan' as const,
    iconBg: 'bg-cyan-500/15',
    iconColor: 'text-cyan-400',
    accent: 'from-cyan-500/8',
    dot: 'bg-cyan-400',
  },
  {
    glow: 'emerald' as const,
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
    accent: 'from-emerald-500/8',
    dot: 'bg-emerald-400',
  },
  {
    glow: 'amber' as const,
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
    accent: 'from-amber-500/8',
    dot: 'bg-amber-400',
  },
  {
    glow: 'rose' as const,
    iconBg: 'bg-rose-500/15',
    iconColor: 'text-rose-400',
    accent: 'from-rose-500/8',
    dot: 'bg-rose-400',
  },
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const palette = cardPalettes[index % cardPalettes.length];
  const Icon = iconMap[course.icon_name] ?? BookOpen;

  return (
    <BentoCard
      id={`course-card-${course.id}`}
      className="p-5"
      glowColor={palette.glow}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Card mesh background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${palette.accent} to-transparent blur-2xl`} />
      </div>

      <div className="relative z-10 flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className={`w-11 h-11 rounded-xl ${palette.iconBg} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`w-5 h-5 ${palette.iconColor}`} />
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${palette.dot} animate-pulse`} />
            <span className="text-xs font-medium text-text-muted">Active</span>
          </div>
        </div>

        {/* Title */}
        <div>
          <h3 className="text-sm font-bold text-text-primary leading-snug mb-1">
            {course.title}
          </h3>
          <p className="text-xs text-text-muted">
            {course.progress >= 75
              ? 'Almost there!'
              : course.progress >= 50
              ? 'Halfway through'
              : course.progress >= 25
              ? 'Making progress'
              : 'Just started'}
          </p>
        </div>

        {/* Progress */}
        <div className="mt-auto">
          <AnimatedProgressBar
            value={course.progress}
            id={`progress-${course.id}`}
          />
        </div>
      </div>
    </BentoCard>
  );
}
