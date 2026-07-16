// src/components/TaskItem.js
import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTodo } from '../context/TodoContext';
import { motion } from 'framer-motion';
import { GripVertical, Trash2, CheckCircle, Circle, Edit3, Save } from 'lucide-react';

export default function TaskItem({ task }) {
  const { toggleComplete, deleteTask, updateTask } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
  };

  const handleSave = () => {
    if (editTitle.trim()) {
      updateTask(task.id, { title: editTitle });
      setIsEditing(false);
    }
  };

  const priorityColors = {
    High: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
    Medium: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    Low: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: isDragging ? 0.6 : 1, y: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className={`group flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-900 border ${task.completed ? 'border-slate-100 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/40' : 'border-slate-200 dark:border-slate-800'} shadow-sm gap-3 transition-colors`}
    >
      <div className="flex items-center gap-3 flex-1">
        {/* Drag Anchor Trigger */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-slate-300 dark:text-slate-700 hover:text-slate-500 dark:hover:text-slate-400 p-1"
          aria-label="Drag control anchor trigger button"
        >
          <GripVertical className="w-4 h-4"/>
        </button>

        {/* Completion Control */}
        <button
          onClick={() => toggleComplete(task.id)}
          className="text-slate-300 hover:text-indigo-600 dark:text-slate-700 dark:hover:text-indigo-400 transition-colors"
        >
          {task.completed ? (
            <CheckCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 fill-indigo-50 dark:fill-slate-950"/>
          ) : (
            <Circle className="w-5 h-5"/>
          )}
        </button>

        {/* Dynamic Edit/Display Box */}
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="flex-1 px-2 py-1 rounded bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-medium text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            autoFocus
          />
        ) : (
          <span
            className={`text-sm font-medium flex-1 break-words ${task.completed ? 'line-through text-slate-400 dark:text-slate-600' : 'text-slate-800 dark:text-slate-200'}`}
          >
            {task.title}
          </span>
        )}
      </div>

      {/* Meta Labels Stack */}
      <div className="flex items-center gap-2">
        <span className={`text-xs px-2.5 py-1 rounded-md border font-semibold tracking-wide ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <span className="hidden sm:inline text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md font-medium">
          {task.category}
        </span>

        {/* Context Operations Menu */}
        <div className="flex items-center gap-0.5 ml-2">
          <button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="p-1.5 rounded-lg text-slate-400 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors"
          >
            {isEditing ? <Save className="w-4 h-4"/> : <Edit3 className="w-4 h-4"/>}
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1.5 rounded-lg text-slate-400 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors"
          >
            <Trash2 className="w-4 h-4"/>
          </button>
        </div>
      </div>
    </motion.div>
  );
}