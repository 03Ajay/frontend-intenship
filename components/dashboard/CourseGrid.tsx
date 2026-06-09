'use client';

import { motion, type Variants } from 'framer-motion';
import type { Course } from '@/types';
import CourseCard from '@/components/dashboard/CourseCard';
import { BookOpen } from 'lucide-react';

interface CourseGridProps {
  courses: Course[];
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 22,
    },
  },
};

export default function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
          <BookOpen className="w-7 h-7 text-text-muted" />
        </div>
        <p className="text-text-secondary font-semibold mb-1">No courses yet</p>
        <p className="text-text-muted text-sm">Add courses to your Supabase database to see them here.</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4"
      aria-label="Active courses"
    >
      {courses.map((course, index) => (
        <motion.div key={course.id} variants={itemVariants}>
          <CourseCard course={course} index={index} />
        </motion.div>
      ))}
    </motion.div>
  );
}
