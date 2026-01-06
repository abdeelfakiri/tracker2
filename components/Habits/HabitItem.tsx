
import React, { useMemo } from 'react';
import { Habit } from '../../types';
import { getTodayStr, calculateStreak, getDayName, getLast7Days } from '../../utils/dateUtils';

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string, date: string) => void;
  onDelete: (id: string) => void;
}

const HabitItem: React.FC<HabitItemProps> = ({ habit, onToggle, onDelete }) => {
  const today = getTodayStr();
  const streak = useMemo(() => calculateStreak(habit.completedDates), [habit.completedDates]);
  const last7Days = useMemo(() => getLast7Days(), []);
  
  const isDoneToday = habit.completedDates.includes(today);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col gap-6 group">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 rounded-2xl flex items-center justify-center text-xl">
            {habit.category === 'Health' ? '🏃' : habit.category === 'Mind' ? '🧠' : '✨'}
          </div>
          <div>
            <h3 className="text-xl font-bold dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {habit.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full uppercase tracking-wider">
                {habit.frequency}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-full flex items-center gap-1">
                🔥 {streak} Day Streak
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onDelete(habit.id)}
          className="text-slate-300 hover:text-red-500 transition-colors p-2"
          aria-label="Delete habit"
        >
          🗑️
        </button>
      </div>

      <div className="flex justify-between gap-2">
        {last7Days.map(date => {
          const isDone = habit.completedDates.includes(date);
          const isCurrentToday = date === today;
          return (
            <button
              key={date}
              onClick={() => onToggle(habit.id, date)}
              className="flex flex-col items-center flex-1 gap-2"
            >
              <span className="text-[10px] font-bold text-slate-400 uppercase">{getDayName(date)[0]}</span>
              <div 
                className={`w-full aspect-square rounded-xl flex items-center justify-center border-2 transition-all ${
                  isDone 
                    ? 'bg-indigo-500 border-indigo-500 text-white shadow-md shadow-indigo-100 dark:shadow-none' 
                    : isCurrentToday 
                      ? 'border-indigo-200 dark:border-indigo-900 bg-transparent' 
                      : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30'
                }`}
              >
                {isDone ? '✓' : ''}
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-2 border-t border-slate-50 dark:border-slate-700 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          Total: <span className="font-bold text-slate-700 dark:text-slate-300">{habit.completedDates.length}</span> sessions
        </span>
        <button
          onClick={() => onToggle(habit.id, today)}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            isDoneToday 
              ? 'bg-green-500 text-white shadow-lg shadow-green-100 dark:shadow-none' 
              : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-indigo-500 hover:text-white'
          }`}
        >
          {isDoneToday ? 'Completed Today' : 'Mark Done'}
        </button>
      </div>
    </div>
  );
};

export default HabitItem;
