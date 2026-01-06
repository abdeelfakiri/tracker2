
import React, { useState } from 'react';
import { Habit, Frequency } from '../../types';
import HabitItem from './HabitItem';
import Modal from '../UI/Modal';

interface HabitListProps {
  habits: Habit[];
  onAdd: (habit: Omit<Habit, 'id' | 'completedDates' | 'createdAt'>) => void;
  onToggle: (id: string, date: string) => void;
  onDelete: (id: string) => void;
}

const HabitList: React.FC<HabitListProps> = ({ habits, onAdd, onToggle, onDelete }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({ name: '', frequency: Frequency.DAILY, category: 'Personal' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHabit.name.trim()) {
      onAdd(newHabit);
      setNewHabit({ name: '', frequency: Frequency.DAILY, category: 'Personal' });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Your Habits</h1>
          <p className="text-slate-500 dark:text-slate-400">Consistency is the key to mastery.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 transition-all transform hover:scale-105 active:scale-95"
        >
          + Add Habit
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {habits.map(habit => (
          <HabitItem 
            key={habit.id} 
            habit={habit} 
            onToggle={onToggle} 
            onDelete={onDelete} 
          />
        ))}
        {habits.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <span className="text-5xl block mb-4">🌱</span>
            <p className="text-xl text-slate-400">Time to plant some new habits!</p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Habit">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Habit Name</label>
            <input 
              type="text" 
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white"
              placeholder="e.g. Exercise for 30 mins"
              value={newHabit.name}
              onChange={e => setNewHabit({ ...newHabit, name: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Frequency</label>
              <select 
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white"
                value={newHabit.frequency}
                onChange={e => setNewHabit({ ...newHabit, frequency: e.target.value as Frequency })}
              >
                <option value={Frequency.DAILY}>Daily</option>
                <option value={Frequency.WEEKLY}>Weekly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <input 
                type="text" 
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none dark:text-white"
                placeholder="e.g. Health"
                value={newHabit.category}
                onChange={e => setNewHabit({ ...newHabit, category: e.target.value })}
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-xl font-bold transition-colors mt-4"
          >
            Start Tracking
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default HabitList;
