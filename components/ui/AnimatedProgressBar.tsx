'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface AnimatedProgressBarProps {
  value: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  id?: string;
}

const colorMap: Record<number, string> = {};

function getProgressColor(value: number): string {
  if (value >= 75) return 'from-emerald-500 to-emerald-400';
  if (value >= 50) return 'from-blue-500 to-cyan-400';
  if (value >= 25) return 'from-amber-500 to-amber-400';
  return 'from-rose-500 to-rose-400';
}

function getGlowColor(value: number): string {
  if (value >= 75) return 'rgba(16, 185, 129, 0.4)';
  if (value >= 50) return 'rgba(59, 130, 246, 0.4)';
  if (value >= 25) return 'rgba(245, 158, 11, 0.4)';
  return 'rgba(244, 63, 94, 0.4)';
}

export default function AnimatedProgressBar({
  value,
  height = 6,
  showLabel = true,
  id,
}: AnimatedProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const gradientClass = getProgressColor(value);
  const glowColor = getGlowColor(value);

  return (
    <div ref={ref} className="w-full" id={id}>
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-text-muted font-medium">Progress</span>
          <motion.span
            className="text-xs font-bold text-text-secondary"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {value}%
          </motion.span>
        </div>
      )}
      {/* Track */}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{
          height: `${height}px`,
          backgroundColor: 'rgba(255,255,255,0.06)',
        }}
      >
        {/* Fill */}
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradientClass}`}
          initial={{ width: '0%' }}
          animate={isInView ? { width: `${value}%` } : { width: '0%' }}
          transition={{
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2,
          }}
          style={{
            boxShadow: `0 0 10px ${glowColor}`,
            willChange: 'transform',
          }}
        />
      </div>
    </div>
  );
}
