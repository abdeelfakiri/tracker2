
import React, { useMemo } from 'react';
import { Expense, Income } from '../../types';

interface DailyFinanceCalendarProps {
  expenses: Expense[];
  incomes: Income[];
}

const DailyFinanceCalendar: React.FC<DailyFinanceCalendarProps> = ({ expenses, incomes }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const dailyData = useMemo(() => {
    const data: Record<string, { expense: number; income: number }> = {};
    
    // Process expenses
    expenses.forEach(e => {
      const d = new Date(e.date);
      if (d.getMonth() === month && d.getFullYear() === year) {
        const day = d.getDate();
        if (!data[day]) data[day] = { expense: 0, income: 0 };
        data[day].expense += e.amount;
      }
    });

    // Process incomes
    incomes.forEach(i => {
      const d = new Date(i.date);
      if (d.getMonth() === month && d.getFullYear() === year) {
        const day = d.getDate();
        if (!data[day]) data[day] = { expense: 0, income: 0 };
        data[day].income += i.amount;
      }
    });

    return data;
  }, [expenses, incomes, month, year]);

  const calendarDays = [];
  // Padding for start of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  // Actual days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold dark:text-white">
          {now.toLocaleString('default', { month: 'long' })} {year}
        </h3>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-slate-500">Income</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400"></span>
            <span className="text-slate-500">Expense</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {dayLabels.map(label => (
          <div key={label} className="text-center text-[10px] md:text-xs font-bold text-slate-400 uppercase py-2">
            {label}
          </div>
        ))}
        {calendarDays.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="aspect-square bg-slate-50/50 dark:bg-slate-900/10 rounded-xl"></div>;
          }

          const info = dailyData[day];
          const isToday = day === now.getDate();

          return (
            <div 
              key={day} 
              className={`aspect-square p-1 md:p-2 rounded-xl border flex flex-col justify-between relative transition-all hover:border-indigo-300 dark:hover:border-indigo-700 cursor-default ${
                isToday 
                  ? 'border-indigo-500 bg-indigo-50/30 dark:bg-indigo-900/20' 
                  : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/40'
              }`}
            >
              <span className={`text-[10px] md:text-xs font-bold ${isToday ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>
                {day}
              </span>
              
              <div className="flex flex-col gap-0.5 md:gap-1">
                {info?.income > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="hidden md:block w-1 h-1 rounded-full bg-green-500"></div>
                    <span className="text-[8px] md:text-[10px] font-black text-green-600 leading-none">
                      +${Math.round(info.income)}
                    </span>
                  </div>
                )}
                {info?.expense > 0 && (
                  <div className="flex items-center gap-1">
                    <div className="hidden md:block w-1 h-1 rounded-full bg-red-400"></div>
                    <span className="text-[8px] md:text-[10px] font-black text-red-500 leading-none">
                      -${Math.round(info.expense)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyFinanceCalendar;
