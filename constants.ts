
import { Habit, Task, Frequency, TaskStatus, Priority, Expense, Income, Budget, ExpenseCategory, IncomeSource, PaymentType } from './types';

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

export const initialHabits: Habit[] = [
  {
    id: '1',
    name: 'Morning Meditation',
    frequency: Frequency.DAILY,
    completedDates: [yesterday, today],
    createdAt: new Date().toISOString(),
    category: 'Health'
  },
  {
    id: '2',
    name: 'Read 20 Pages',
    frequency: Frequency.DAILY,
    completedDates: [yesterday],
    createdAt: new Date().toISOString(),
    category: 'Mind'
  }
];

export const initialTasks: Task[] = [
  {
    id: '101',
    title: 'Complete Project Documentation',
    description: 'Write down all API endpoints and component structures.',
    dueDate: today,
    priority: Priority.HIGH,
    status: TaskStatus.TODO,
    createdAt: new Date().toISOString()
  }
];

// Cleaned up financial defaults as requested
export const initialExpenses: Expense[] = [];

export const initialIncomes: Income[] = [];

export const initialBudgets: Budget[] = [
  { category: ExpenseCategory.FOOD, monthlyLimit: 500 },
  { category: ExpenseCategory.TRANSPORT, monthlyLimit: 200 },
  { category: ExpenseCategory.ENTERTAINMENT, monthlyLimit: 300 },
  { category: ExpenseCategory.GYM, monthlyLimit: 50 },
  { category: ExpenseCategory.HEALTH, monthlyLimit: 150 },
  { category: ExpenseCategory.RENT, monthlyLimit: 1200 },
  { category: ExpenseCategory.OTHER, monthlyLimit: 100 }
];
