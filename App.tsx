
import React, { useState, useEffect } from 'react';
import { ViewType, Habit, Task, TaskStatus } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import HabitList from './components/Habits/HabitList';
import TaskList from './components/Tasks/TaskList';
import FinanceView from './components/Finance/FinanceView';
import { initialHabits, initialTasks } from './constants';
import { FinanceProvider } from './context/FinanceContext';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('zenTrackerTheme');
    return saved === 'dark';
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('zenTrackerHabits');
    return saved ? JSON.parse(saved) : initialHabits;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('zenTrackerTasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('zenTrackerHabits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('zenTrackerTasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('zenTrackerTheme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('zenTrackerTheme', 'light');
    }
  }, [isDarkMode]);

  const addHabit = (habit: Omit<Habit, 'id' | 'completedDates' | 'createdAt'>) => {
    const newHabit: Habit = {
      ...habit,
      id: crypto.randomUUID(),
      completedDates: [],
      createdAt: new Date().toISOString()
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (id: string, date: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const isCompleted = h.completedDates.includes(date);
        return {
          ...h,
          completedDates: isCompleted 
            ? h.completedDates.filter(d => d !== date)
            : [...h.completedDates, date]
        };
      }
      return h;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <FinanceProvider>
      <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors">
        <Sidebar 
          currentView={currentView} 
          setView={setCurrentView} 
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {currentView === 'dashboard' && (
              <Dashboard habits={habits} tasks={tasks} toggleHabit={toggleHabit} />
            )}
            {currentView === 'habits' && (
              <HabitList 
                habits={habits} 
                onAdd={addHabit} 
                onToggle={toggleHabit} 
                onDelete={deleteHabit} 
              />
            )}
            {currentView === 'tasks' && (
              <TaskList 
                tasks={tasks} 
                onAdd={addTask} 
                onUpdateStatus={updateTaskStatus} 
                onDelete={deleteTask} 
              />
            )}
            {currentView === 'finance' && <FinanceView />}
          </div>
        </main>
      </div>
    </FinanceProvider>
  );
};

export default App;
