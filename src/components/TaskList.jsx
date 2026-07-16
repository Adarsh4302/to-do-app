// src/components/TaskList.js
import React from 'react';
import { useTodo } from '../context/TodoContext';
import TaskItem from './TaskItem';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';

export default function TaskList() {
  const { tasks, setTasks, filters, setFilters } = useTodo();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Apply filters and sorting
  const processTasks = () => {
    let output = [...tasks];

    if (filters.search.trim()) {
      output = output.filter(t => t.title.toLowerCase().includes(filters.search.toLowerCase()));
    }
    if (filters.status !== 'all') {
      output = output.filter(t => filters.status === 'completed' ? t.completed : !t.completed);
    }
    if (filters.priority !== 'all') {
      output = output.filter(t => t.priority === filters.priority);
    }
    if (filters.category !== 'all') {
      output = output.filter(t => t.category === filters.category);
    }

    // Explicit sorting strategies
    output.sort((a, b) => {
      if (filters.sortBy === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
      if (filters.sortBy === 'creation') return new Date(b.createdAt) - new Date(a.createdAt);
      if (filters.sortBy === 'priority') {
        const ranks = { High: 3, Medium: 2, Low: 1 };
        return ranks[b.priority] - ranks[a.priority];
      }
      return 0;
    });

    return output;
  };

  const processedList = processTasks();

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setTasks((items) => {
      const oldIdx = items.findIndex((i) => i.id === active.id);
      const newIdx = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, oldIdx, newIdx);
    });
  };

  return (
    <div className="mt-6 flex flex-col gap-4">
      {/* Control Filters Block */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-wrap gap-3 items-center justify-between text-sm transition-colors">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-400 font-medium">
            <SlidersHorizontal className="w-4 h-4"/>
            <span>Refine:</span>
          </div>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All States</option>
            <option value="active">Active Execution</option>
            <option value="completed">Completed Items</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
            className="bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-medium text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="all">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        <select
          value={filters.sortBy}
          onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 font-medium text-indigo-600 dark:text-indigo-400 focus:outline-none"
        >
          <option value="dueDate">Sort by Expiration</option>
          <option value="priority">Sort by Urgency</option>
          <option value="creation">Sort by Sequence Entered</option>
        </select>
      </div>

      {/* Interactive Core List Context */}
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors}>
        <SortableContext items={processedList.map((task) => task.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2.5">
            <AnimatePresence mode="popLayout">
              {processedList.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </AnimatePresence>
            {processedList.length === 0 && (
              <div className="text-center py-12 text-slate-400 dark:text-slate-600 font-medium text-sm">
                No targeted objective structures matches selection criteria.
              </div>
            )}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}