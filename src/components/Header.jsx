import React from 'react';
import { useTodo } from '../context/TodoContext';
import { Sun, Moon, Flame, Trophy } from 'lucide-react';

export default function Header() {
  const { theme, toggleTheme, streak, tasks } = useTodo();
  const completedCount = tasks.filter((t) => t.completed).length;

  // Gamification badges computed dynamically
  const getBadgeTier = () => {
    if (completedCount >= 15) return { name: 'Grandmaster', color: 'bg-purple-500 text-white' };
    if (completedCount >= 7) return { name: 'Executioner', color: 'bg-amber-500 text-white' };
    if (completedCount >= 1) return { name: 'Initiate', color: 'bg-emerald-500 text-white' };
    return { name: 'Novice', color: 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300' };
  };

  const badge = getBadgeTier();

  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          FlowState <span className="text-indigo-600 dark:text-indigo-400">Taskroom</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1"> Organize your execution, optimize your velocity.</p>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
        {/* Streak Component */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 font-medium text-sm border border-orange-200/60 dark:border-orange-900/40">
          <Flame className="w-4 h-4 fill-current"/>
          <span>{streak.count} Day Streak</span>
        </div>

        {/* Badge Tier Component */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-semibold text-sm transition-all ${badge.color}`}>
          <Trophy className="w-4 h-4"/>
          <span>{badge.name}</span>
        </div>

        {/* Theme Toggler */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:scale-105 active:scale-95 transition-all border border-slate-200 dark:border-slate-700"
          aria-label="Toggle structural dark theme state"
        >
          {theme === 'light' ? <Moon className="w-5 h-5"/> : <Sun className="w-5 h-5"/>}
        </button>
      </div>
    </header>
  );
}