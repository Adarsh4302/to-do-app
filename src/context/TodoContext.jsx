import React, { createContext, useContext, useState, useEffect } from 'react';

const TodoContext = createContext();

export const useTodo = () => useContext(TodoContext);
export const useTodos = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('app_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('app_theme') || 'light';
    } catch {
      return 'light';
    }
  });

  const [streak, setStreak] = useState(() => {
    try {
      const saved = localStorage.getItem('app_streak');
      return saved ? JSON.parse(saved) : { count: 0, lastCompletedDate: null };
    } catch {
      return { count: 0, lastCompletedDate: null };
    }
  });

  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    priority: 'all',
    category: 'all',
    sortBy: 'dueDate',
  });

  useEffect(() => {
    localStorage.setItem('app_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('app_streak', JSON.stringify(streak));
  }, [streak]);

  const addTask = (taskData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      title: taskData.title.trim(),
      priority: taskData.priority || 'Medium',
      category: taskData.category || 'Personal',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedFields } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    setStreak((prev) => {
      if (prev.lastCompletedDate === today) return prev;
      const isContinuation = prev.lastCompletedDate === yesterday || prev.lastCompletedDate === null;
      return {
        count: isContinuation ? prev.count + 1 : 1,
        lastCompletedDate: today,
      };
    });
  };

  const toggleComplete = (id) => {
    setTasks((prev) => {
      const nextTasks = prev.map((task) => {
        if (task.id !== id) return task;
        const completed = !task.completed;
        return {
          ...task,
          completed,
          completedAt: completed ? new Date().toISOString() : task.completedAt,
        };
      });

      const changedTask = nextTasks.find((task) => task.id === id);
      if (changedTask?.completed) {
        updateStreak();
      }

      return nextTasks;
    });
  };

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <TodoContext.Provider
      value={{
        tasks,
        setTasks,
        theme,
        toggleTheme,
        streak,
        filters,
        setFilters,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
