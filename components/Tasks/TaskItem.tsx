
import React from 'react';
import { Task, TaskStatus, Priority } from '../../types';

interface TaskItemProps {
  task: Task;
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdateStatus, onDelete }) => {
  const isDone = task.status === TaskStatus.DONE;

  const priorityColors = {
    [Priority.LOW]: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    [Priority.MEDIUM]: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400',
    [Priority.HIGH]: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
      <div className="flex items-start gap-4 flex-1">
        <button 
          onClick={() => onUpdateStatus(task.id, isDone ? TaskStatus.TODO : TaskStatus.DONE)}
          className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            isDone 
              ? 'bg-indigo-500 border-indigo-500 text-white' 
              : 'border-slate-200 dark:border-slate-600 bg-transparent hover:border-indigo-500'
          }`}
        >
          {isDone && '✓'}
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`text-lg font-semibold dark:text-white ${isDone ? 'line-through text-slate-400' : ''}`}>
              {task.title}
            </h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{task.description}</p>
          <div className="mt-2 flex items-center gap-4">
            <span className="text-xs text-slate-400 flex items-center gap-1">
              📅 {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-lg capitalize ${
              task.status === TaskStatus.DONE ? 'text-green-500 bg-green-50 dark:bg-green-900/20' : 
              task.status === TaskStatus.IN_PROGRESS ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' :
              'text-slate-500 bg-slate-50 dark:bg-slate-700/50'
            }`}>
              {task.status.replace('-', ' ')}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-50 dark:border-slate-700">
        <select 
          value={task.status}
          onChange={(e) => onUpdateStatus(task.id, e.target.value as TaskStatus)}
          className="bg-slate-50 dark:bg-slate-700 text-xs font-bold p-2 rounded-xl outline-none dark:text-white"
        >
          <option value={TaskStatus.TODO}>To Do</option>
          <option value={TaskStatus.IN_PROGRESS}>Working</option>
          <option value={TaskStatus.DONE}>Done</option>
        </select>
        <button 
          onClick={() => onDelete(task.id)}
          className="p-2 text-slate-300 hover:text-red-500 transition-colors"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
