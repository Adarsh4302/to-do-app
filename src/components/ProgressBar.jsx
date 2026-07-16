import React from 'react';
import { useTodo } from '../context/TodoContext';
import { motion } from 'framer-motion';

export default function ProgressBar() {
  const { tasks } = useTodo();
  
  if (tasks.length === 0) return null;

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-sm transition-colors mt-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Daily Trajectory Completion</span>
        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
        {completed} of {total} elements finalized completely
      </p>
    </div>
  );
}