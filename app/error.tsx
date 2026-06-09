'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Dashboard error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-3xl p-8 max-w-md w-full text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-accent-rose/10 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-accent-rose" />
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Something went wrong</h2>
        <p className="text-text-secondary text-sm mb-6">
          {error.message?.includes('supabase') || error.message?.includes('fetch')
            ? 'Failed to connect to the database. Please check your Supabase configuration.'
            : 'An unexpected error occurred. Please try again.'}
        </p>
        <button
          id="error-retry-btn"
          onClick={reset}
          className="flex items-center gap-2 bg-accent-blue/10 hover:bg-accent-blue/20 border border-accent-blue/30 text-accent-blue px-6 py-3 rounded-xl font-medium text-sm transition-colors mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      </motion.div>
    </div>
  );
}
