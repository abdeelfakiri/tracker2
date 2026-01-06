
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Expense, Income, Budget } from '../types';
import { initialExpenses, initialIncomes, initialBudgets } from '../constants';

interface FinanceContextType {
  expenses: Expense[];
  incomes: Income[];
  budgets: Budget[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  addIncome: (income: Omit<Income, 'id'>) => void;
  updateBudget: (budget: Budget) => void;
  deleteExpense: (id: string) => void;
  deleteIncome: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('zenFinanceExpenses');
    return saved ? JSON.parse(saved) : initialExpenses;
  });

  const [incomes, setIncomes] = useState<Income[]>(() => {
    const saved = localStorage.getItem('zenFinanceIncomes');
    return saved ? JSON.parse(saved) : initialIncomes;
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('zenFinanceBudgets');
    return saved ? JSON.parse(saved) : initialBudgets;
  });

  useEffect(() => {
    localStorage.setItem('zenFinanceExpenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('zenFinanceIncomes', JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem('zenFinanceBudgets', JSON.stringify(budgets));
  }, [budgets]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses(prev => [...prev, { ...expense, id: crypto.randomUUID() }]);
  };

  const addIncome = (income: Omit<Income, 'id'>) => {
    setIncomes(prev => [...prev, { ...income, id: crypto.randomUUID() }]);
  };

  const updateBudget = (budget: Budget) => {
    setBudgets(prev => prev.map(b => b.category === budget.category ? budget : b));
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const deleteIncome = (id: string) => {
    setIncomes(prev => prev.filter(i => i.id !== id));
  };

  return (
    <FinanceContext.Provider value={{ expenses, incomes, budgets, addExpense, addIncome, updateBudget, deleteExpense, deleteIncome }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within a FinanceProvider');
  return context;
};
