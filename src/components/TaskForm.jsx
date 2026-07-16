import React, { useState } from 'react';
import { useTodo } from '../context/TodoContext';
import { Plus } from 'lucide-react';

export default function TaskForm() {
  const { addTask } = useTodo();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, priority, category, dueDate });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-colors mt-6 flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="What objective requires resolution next?..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5"/>
          <span>Insert Objective</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Priority Picker */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Priority Level</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {/* Category Picker */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Category Allocation</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          >
            <option>Work</option>
            <option>Personal</option>
            <option>Study</option>
            <option>Home</option>
          </select>
        </div>

        {/* Expiration Target */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
          />
        </div>
      </div>
    </form>
  );
}