'use client';

import { motion, MotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface BentoCardProps extends Omit<MotionProps, 'children'> {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose';
  id?: string;
}

const glowMap = {
  blue: {
    shadow: '0 0 30px rgba(59, 130, 246, 0.12)',
    border: 'rgba(59, 130, 246, 0.2)',
    gradient: 'from-blue-500/5 to-transparent',
  },
  purple: {
    shadow: '0 0 30px rgba(139, 92, 246, 0.12)',
    border: 'rgba(139, 92, 246, 0.2)',
    gradient: 'from-purple-500/5 to-transparent',
  },
  cyan: {
    shadow: '0 0 30px rgba(6, 182, 212, 0.12)',
    border: 'rgba(6, 182, 212, 0.2)',
    gradient: 'from-cyan-500/5 to-transparent',
  },
  emerald: {
    shadow: '0 0 30px rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.2)',
    gradient: 'from-emerald-500/5 to-transparent',
  },
  amber: {
    shadow: '0 0 30px rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.2)',
    gradient: 'from-amber-500/5 to-transparent',
  },
  rose: {
    shadow: '0 0 30px rgba(244, 63, 94, 0.12)',
    border: 'rgba(244, 63, 94, 0.2)',
    gradient: 'from-rose-500/5 to-transparent',
  },
};

export default function BentoCard({
  children,
  className = '',
  glowColor = 'blue',
  id,
  ...motionProps
}: BentoCardProps) {
  const glow = glowMap[glowColor];

  return (
    <motion.article
      id={id}
      className={`relative overflow-hidden rounded-2xl glass-card noise-texture ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileHover={{
        scale: 1.02,
        boxShadow: glow.shadow,
        borderColor: glow.border,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20,
        },
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
      style={{
        willChange: 'transform, opacity',
      }}
      {...motionProps}
    >
      {/* Subtle gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${glow.gradient} pointer-events-none z-0`}
      />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
