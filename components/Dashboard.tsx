
import React, { useMemo } from 'react';
import { Habit, Task, Frequency, TaskStatus } from '../types';
import ProgressCircle from './Charts/ProgressCircle';
import { getTodayStr, getDayName, getLast7Days } from '../utils/dateUtils';
import ActivityCharts from './Charts/ActivityCharts';

interface DashboardProps {
  habits: Habit[];
  tasks: Task[];
  toggleHabit: (id: string, date: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ habits, tasks, toggleHabit }) => {
  const today = getTodayStr();

  const stats = useMemo(() => {
    const dailyHabits = habits.filter(h => h.frequency === Frequency.DAILY);
    const completedToday = dailyHabits.filter(h => h.completedDates.includes(today)).length;
    const habitPercent = dailyHabits.length > 0 ? (completedToday / dailyHabits.length) * 100 : 0;

    const pendingTasks = tasks.filter(t => t.status !== TaskStatus.DONE);
    const completedTasks = tasks.filter(t => t.status === TaskStatus.DONE);
    const taskPercent = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;

    return {
      habitCount: dailyHabits.length,
      habitCompleted: completedToday,
      habitPercent,
      taskCount: tasks.length,
      taskCompleted: completedTasks.length,
      taskPercent
    };
  }, [habits, tasks, today]);

  const last7DaysData = useMemo(() => {
    const dates = getLast7Days();
    return dates.map(date => {
      const dailyHabits = habits.filter(h => h.frequency === Frequency.DAILY);
      const completedCount = dailyHabits.filter(h => h.completedDates.includes(date)).length;
      return {
        name: getDayName(date),
        completed: completedCount,
        total: dailyHabits.length
      };
    });
  }, [habits]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Good day, Friend</h1>
          <p className="text-slate-500 dark:text-slate-400">Here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center rounded-full">🔥</div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold">Total Streaks</p>
              <p className="text-xl font-bold dark:text-white">
                {habits.reduce((acc, h) => acc + (h.completedDates.length > 0 ? 1 : 0), 0)}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-lg font-semibold mb-6 dark:text-white">Daily Completion</h2>
          <div className="flex justify-around items-center">
            <ProgressCircle 
              percentage={stats.habitPercent} 
              label="Habits" 
              color="stroke-indigo-500"
            />
            <ProgressCircle 
              percentage={stats.taskPercent} 
              label="Tasks" 
              color="stroke-purple-500"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-lg font-semibold mb-6 dark:text-white">Today's Quick List</h2>
          <div className="space-y-3">
            {habits.filter(h => h.frequency === Frequency.DAILY).slice(0, 4).map(habit => {
              const done = habit.completedDates.includes(today);
              return (
                <div key={habit.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${done ? 'bg-green-500' : 'bg-slate-300'}`} />
                    <span className={`font-medium ${done ? 'text-slate-400 line-through' : 'dark:text-white'}`}>{habit.name}</span>
                  </div>
                  <button 
                    onClick={() => toggleHabit(habit.id, today)}
                    className={`p-1 rounded-lg border transition-all ${
                      done 
                        ? 'bg-green-50 border-green-200 text-green-600' 
                        : 'border-slate-200 text-slate-300 hover:border-indigo-500 hover:text-indigo-500'
                    }`}
                  >
                    {done ? '✓' : '○'}
                  </button>
                </div>
              );
            })}
            {habits.length === 0 && <p className="text-slate-500 text-center py-4">No habits yet. Start small!</p>}
          </div>
        </div>
      </section>

      <ActivityCharts data={last7DaysData} />
    </div>
  );
};

export default Dashboard;
