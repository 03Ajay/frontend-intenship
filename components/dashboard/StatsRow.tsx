'use client';

import { motion, type Variants } from 'framer-motion';
import { Clock, TrendingUp, Award, Zap } from 'lucide-react';
import BentoCard from '@/components/ui/BentoCard';

interface StatItem {
  icon: React.ElementType;
  label: string;
  value: string;
  sub: string;
  color: 'blue' | 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose';
  iconBg: string;
  iconColor: string;
}

const stats: StatItem[] = [
  {
    icon: Clock,
    label: 'Study Time',
    value: '24h',
    sub: 'This week',
    color: 'cyan',
    iconBg: 'bg-cyan-500/15',
    iconColor: 'text-cyan-400',
  },
  {
    icon: TrendingUp,
    label: 'XP Earned',
    value: '2,840',
    sub: '+340 today',
    color: 'emerald',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Award,
    label: 'Certificates',
    value: '3',
    sub: '1 in progress',
    color: 'amber',
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
  },
  {
    icon: Zap,
    label: 'Avg. Score',
    value: '94%',
    sub: 'Last 10 quizzes',
    color: 'purple',
    iconBg: 'bg-purple-500/15',
    iconColor: 'text-purple-400',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 22 },
  },
};

export default function StatsRow() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="col-span-full grid grid-cols-2 lg:grid-cols-4 gap-3"
      aria-label="Learning statistics"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div key={stat.label} variants={itemVariants}>
            <BentoCard
              id={`stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}
              className="p-4"
              glowColor={stat.color}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="relative z-10 flex flex-col gap-3">
                <div className={`w-9 h-9 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
                  <Icon className={`w-4.5 h-4.5 w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div>
                  <p className="text-xl font-bold text-text-primary">{stat.value}</p>
                  <p className="text-xs font-semibold text-text-secondary mt-0.5">{stat.label}</p>
                  <p className="text-xs text-text-muted mt-0.5">{stat.sub}</p>
                </div>
              </div>
            </BentoCard>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
