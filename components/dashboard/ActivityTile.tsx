'use client';

import type { Variants } from 'framer-motion';
import { motion } from 'framer-motion';
import BentoCard from '@/components/ui/BentoCard';
import { Activity } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

interface ActivityDay {
  count: number;
  date: string;
}

// Generate mock contribution data for the past 12 weeks
// Accepts an optional seed so server and client produce the same sequence
function generateActivityData(): ActivityDay[][] {
  const weeks = 12;
  const days = 7;
  const data: ActivityDay[][] = [];
  const today = new Date();

  for (let w = weeks - 1; w >= 0; w--) {
    const week: ActivityDay[] = [];
    for (let d = 0; d < days; d++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (w * 7 + (days - 1 - d)));
      const isFuture = date > today;
      week.push({
        // Use a deterministic value based on position — no Math.random()
        count: isFuture ? 0 : ((w * 7 + d) * 13 + 7) % 5,
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      });
    }
    data.push(week);
  }
  return data;
}

function getCellColor(count: number): string {
  if (count === 0) return 'bg-white/[0.04]';
  if (count === 1) return 'bg-blue-900/60';
  if (count === 2) return 'bg-blue-700/70';
  if (count === 3) return 'bg-blue-500/80';
  return 'bg-blue-400';
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.008 },
  },
};

const cellVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  },
};

export default function ActivityTile() {
  // Generate data deterministically — same on server and client (no Math.random)
  const activityData = useMemo(() => generateActivityData(), []);

  const totalContributions = useMemo(
    () => activityData.flat().reduce((sum, d) => sum + d.count, 0),
    [activityData]
  );

  return (
    <BentoCard
      id="activity-tile"
      className="col-span-full lg:col-span-1 p-5 sm:p-6"
      glowColor="purple"
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-purple-500/8 blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-500/15 flex items-center justify-center">
              <Activity className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Learning Activity</h2>
              <p className="text-xs text-text-muted">Past 12 weeks</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-purple-400">{totalContributions}</p>
            <p className="text-xs text-text-muted">sessions</p>
          </div>
        </div>

        {/* Grid */}
        <div className="overflow-x-auto">
          <div className="flex gap-1 min-w-0">
            {/* Day labels */}
            <div className="flex flex-col justify-around pt-5 pr-1 gap-[2px]">
              {DAYS_OF_WEEK.map((day, i) =>
                i % 2 === 0 ? (
                  <span key={day} className="text-[9px] text-text-muted leading-none h-[10px]">
                    {day}
                  </span>
                ) : (
                  <span key={day} className="h-[10px]" />
                )
              )}
            </div>

            {/* Cells */}
            <motion.div
              className="flex gap-1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {activityData.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((day, di) => (
                    <motion.div
                      key={`${wi}-${di}`}
                      variants={cellVariants}
                      className={`w-[10px] h-[10px] rounded-[2px] activity-cell ${getCellColor(
                        day.count
                      )}`}
                      title={`${day.date}: ${day.count} session${day.count !== 1 ? 's' : ''}`}
                    />
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 mt-3 justify-end">
          <span className="text-[10px] text-text-muted">Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <div
              key={lvl}
              className={`w-2.5 h-2.5 rounded-[2px] ${getCellColor(lvl)}`}
            />
          ))}
          <span className="text-[10px] text-text-muted">More</span>
        </div>
      </div>
    </BentoCard>
  );
}
