
import React from 'react';
import { Budget } from '../../types';

interface BudgetProgressProps {
  budget: Budget;
  spent: number;
}

const BudgetProgress: React.FC<BudgetProgressProps> = ({ budget, spent }) => {
  const percentage = Math.min((spent / budget.monthlyLimit) * 100, 100);
  const size = 64;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const getStatusColor = () => {
    if (percentage >= 100) return 'stroke-red-500';
    if (percentage >= 80) return 'stroke-orange-500';
    return 'stroke-indigo-500';
  };

  const getBgStatusColor = () => {
    if (percentage >= 100) return 'bg-red-50 text-red-600';
    if (percentage >= 80) return 'bg-orange-50 text-orange-600';
    return 'bg-indigo-50 text-indigo-600';
  };

  return (
    <div className="flex items-center gap-4 group">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            className="stroke-slate-100 dark:stroke-slate-700"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={`${getStatusColor()} transition-all duration-700 ease-out`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] font-black dark:text-white">{Math.round(percentage)}%</span>
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-0.5">
          <h4 className="text-sm font-bold dark:text-white">{budget.category}</h4>
          <span className="text-xs text-slate-400 font-medium">${Math.round(spent)} / ${budget.monthlyLimit}</span>
        </div>
        <div className="flex items-center gap-2">
           <div className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter ${getBgStatusColor()}`}>
             {percentage >= 100 ? 'Limit Reached' : percentage >= 80 ? 'Warning' : 'On Track'}
           </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetProgress;
