import React, { useState } from 'react';
import { generateAITasks } from '../services/Anthropic';
import { useTodo } from '../context/TodoContext';
import { MessageSquare, X, Sparkles, Loader2, Check, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chatbot() {
  const { setTasks } = useTodo();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [role, setRole] = useState('Professional');
  const [suggestions, setSuggestions] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLaunchAI = async () => {
    if (!goal.trim()) return;
    setErrorMsg('');
    setStep(2);

    try {
      const parsedTasks = await generateAITasks(goal, role);
      setSuggestions(parsedTasks.map((t, idx) => ({ ...t, id: `ai-${idx}-${Date.now()}`, selected: true })));
      setStep(3);
    } catch (err) {
      setErrorMsg(err.message || 'Failed execution loop. Verify connection configurations.');
      setStep(1);
    }
  };

  const handleToggleSuggestion = (id) => {
    setSuggestions((prev) => prev.map((t) => (t.id === id ? { ...t, selected: !t.selected } : t)));
  };

  const handleCommitSuggestions = () => {
    const qualifiedItems = suggestions
      .filter((t) => t.selected)
      .map((t) => ({
        id: `task-${Math.random() * 10000}-${Date.now()}`,
        title: t.title,
        priority: t.priority,
        category: t.category,
        dueDate: new Date().toISOString().split('T')[0],
        completed: false,
        createdAt: new Date().toISOString(),
      }));

    if (qualifiedItems.length > 0) {
      setTasks((prev) => [...qualifiedItems, ...prev]);
    }
    resetState();
  };

  const resetState = () => {
    setGoal('');
    setSuggestions([]);
    setStep(1);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white p-4 rounded-full shadow-xl flex items-center justify-center border border-indigo-400/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden font-sans"
          >
            <div className="bg-slate-900 text-white p-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400 fill-current" />
              <div>
                <h3 className="font-bold text-sm">FlowState AI Task Builder</h3>
                <p className="text-xs text-slate-400">Powered by Claude 3.5 Sonnet</p>
              </div>
            </div>

            <div className="p-4 max-h-[420px] overflow-y-auto">
              {errorMsg && (
                <div className="mb-3 p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 rounded-xl text-xs flex items-center gap-2 font-medium">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {step === 1 && (
                <div className="flex flex-col gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                    Provide your primary daily objectives, and the system AI will generate an optimized, actionable roadmap layout instantly.
                  </p>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Your Objective Profile</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                    >
                      <option>Professional</option>
                      <option>Student</option>
                      <option>Homemaker</option>
                      <option>Entrepreneur</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">What goal are you tackling today?</label>
                    <textarea
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="e.g., Launching the MVP landing page and doing a comprehensive review..."
                      rows={3}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium resize-none"
                    />
                  </div>
                  <button
                    onClick={handleLaunchAI}
                    disabled={!goal.trim()}
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Synthesize Task Blueprint</span>
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="py-12 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide">Assembling tailored task matrix...</p>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">Verify suggested implementations:</p>
                  <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
                    {suggestions.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleToggleSuggestion(item.id)}
                        className={`p-3 rounded-xl border cursor-pointer text-left transition-all flex items-start gap-2.5 ${item.selected ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/60' : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800'}`}
                      >
                        <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border ${item.selected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                          {item.selected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-medium leading-tight ${item.selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-600'}`}>{item.title}</p>
                          <div className="flex gap-1.5 mt-1">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-500">{item.priority}</span>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{item.category}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleCommitSuggestions}
                      className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors"
                    >
                      Inject Accepted
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
