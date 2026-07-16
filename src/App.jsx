import React from 'react';
import { TodoProvider } from './context/TodoContext';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
        <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
          <Header />
          <ProgressBar />
          <TaskForm />
          <TaskList />
        </div>
        <Chatbot />
      </div>
    </TodoProvider>
  );
}
