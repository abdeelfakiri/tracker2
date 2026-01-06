
export enum Frequency {
  DAILY = 'daily',
  WEEKLY = 'weekly'
}

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  DONE = 'done'
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface Habit {
  id: string;
  name: string;
  frequency: Frequency;
  completedDates: string[]; // ISO Strings (YYYY-MM-DD)
  createdAt: string;
  category: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  createdAt: string;
}

export type ViewType = 'dashboard' | 'habits' | 'tasks' | 'finance';

// Financial Types
export enum ExpenseCategory {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  RENT = 'Rent',
  GYM = 'Gym',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  OTHER = 'Other'
}

export enum IncomeSource {
  SALARY = 'Salary',
  FREELANCE = 'Freelance',
  GIFT = 'Gift',
  OTHER = 'Other'
}

export enum PaymentType {
  CASH = 'Cash',
  CARD = 'Card',
  ONLINE = 'Online'
}

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  paymentType: PaymentType;
  date: string;
  note?: string;
  isNecessary: boolean;
}

export interface Income {
  id: string;
  amount: number;
  source: IncomeSource;
  date: string;
  note?: string;
}

export interface Budget {
  category: ExpenseCategory;
  monthlyLimit: number;
}
