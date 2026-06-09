'use client';

import { motion } from 'framer-motion';
import { Flame, Target, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import BentoCard from '@/components/ui/BentoCard';

interface HeroTileProps {
  name?: string;
  streak?: number;
}

export default function HeroTile({ name = 'Alex', streak = 12 }: HeroTileProps) {
  // Compute greeting only on the client to avoid SSR/hydration mismatch
  const [greeting, setGreeting] = useState('Welcome back');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  return (
    <BentoCard
      id="hero-tile"
      className="col-span-full lg:col-span-2 p-6 sm:p-8"
      glowColor="blue"
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Background mesh gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/8 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-purple-500/8 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyan-500/4 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        {/* Left: Greeting */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase">
              Active now
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-text-primary mb-1"
          >
            {greeting},{' '}
            <span className="gradient-text">{name}</span> 👋
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-text-secondary text-sm sm:text-base"
          >
            You&apos;re making great progress. Keep up the momentum!
          </motion.p>
        </div>

        {/* Right: Stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex gap-4"
        >
          {/* Streak */}
          <div className="flex flex-col items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-2xl px-5 py-4">
            <div className="flex items-center gap-1">
              <Flame className="w-5 h-5 text-amber-400" />
              <motion.span
                className="text-2xl font-bold text-amber-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {streak}
              </motion.span>
            </div>
            <span className="text-xs font-semibold text-amber-400/70 whitespace-nowrap">
              Day Streak
            </span>
          </div>

          {/* Goal */}
          <div className="flex flex-col items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-2xl px-5 py-4">
            <div className="flex items-center gap-1">
              <Target className="w-5 h-5 text-purple-400" />
              <span className="text-2xl font-bold text-purple-400">4</span>
            </div>
            <span className="text-xs font-semibold text-purple-400/70 whitespace-nowrap">
              Courses
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom badges */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="relative z-10 flex flex-wrap gap-2 mt-6"
      >
        {['React Expert', 'TypeScript Pro', 'Top 5%'].map((badge, i) => (
          <span
            key={badge}
            className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-text-secondary"
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            {badge}
          </span>
        ))}
      </motion.div>
    </BentoCard>
  );
}
