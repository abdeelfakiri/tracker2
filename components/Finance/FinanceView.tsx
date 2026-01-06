
import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { ExpenseCategory, IncomeSource, PaymentType, Expense, Income } from '../../types';
import Modal from '../UI/Modal';
import FinancialCharts from './FinancialCharts';
import BudgetProgress from './BudgetProgress';
import DailyFinanceCalendar from './DailyFinanceCalendar';

const FinanceView: React.FC = () => {
  const { expenses, incomes, budgets, addExpense, addIncome } = useFinance();
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);

  // Initialize with empty/nullish values to remove default "0"
  const [newExpense, setNewExpense] = useState<any>({
    amount: '',
    category: ExpenseCategory.FOOD,
    paymentType: PaymentType.CARD,
    date: new Date().toISOString().split('T')[0],
    isNecessary: true,
    note: ''
  });

  const [newIncome, setNewIncome] = useState<any>({
    amount: '',
    source: IncomeSource.SALARY,
    date: new Date().toISOString().split('T')[0],
    note: ''
  });

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const currentMonthData = useMemo(() => {
    const monthlyExpenses = expenses.filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
    const monthlyIncomes = incomes.filter(i => {
      const d = new Date(i.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const totalExp = monthlyExpenses.reduce((acc, e) => acc + e.amount, 0);
    const totalInc = monthlyIncomes.reduce((acc, i) => acc + i.amount, 0);

    return {
      totalExpenses: totalExp,
      totalIncome: totalInc,
      balance: totalInc - totalExp,
    };
  }, [expenses, incomes, currentMonth, currentYear]);

  const insights = useMemo(() => {
    const catTotals = Object.values(ExpenseCategory).map(cat => ({
      category: cat,
      total: expenses.filter(e => e.category === cat && new Date(e.date).getMonth() === currentMonth).reduce((a, b) => a + b.amount, 0)
    }));
    const highest = catTotals.sort((a, b) => b.total - a.total)[0];
    
    const lastMonthExpenses = expenses.filter(e => {
      const d = new Date(e.date);
      const targetMonth = currentMonth === 0 ? 11 : currentMonth - 1;
      const targetYear = currentMonth === 0 ? currentYear - 1 : currentYear;
      return d.getMonth() === targetMonth && d.getFullYear() === targetYear;
    }).reduce((acc, e) => acc + e.amount, 0);

    let comparisonMsg = "Tracking your first full month!";
    if (lastMonthExpenses > 0) {
      const diff = ((currentMonthData.totalExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;
      comparisonMsg = diff > 0 
        ? `You spent ${Math.abs(Math.round(diff))}% more than last month.`
        : `Great! You saved ${Math.abs(Math.round(diff))}% compared to last month.`;
    }

    return { highest, comparisonMsg };
  }, [expenses, currentMonth, currentYear, currentMonthData.totalExpenses]);

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExpense.amount) {
      addExpense({
        ...newExpense,
        amount: parseFloat(newExpense.amount)
      });
      setIsExpenseModalOpen(false);
      setNewExpense({
        amount: '',
        category: ExpenseCategory.FOOD,
        paymentType: PaymentType.CARD,
        date: new Date().toISOString().split('T')[0],
        isNecessary: true,
        note: ''
      });
    }
  };

  const handleIncomeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newIncome.amount) {
      addIncome({
        ...newIncome,
        amount: parseFloat(newIncome.amount)
      });
      setIsIncomeModalOpen(false);
      setNewIncome({
        amount: '',
        source: IncomeSource.SALARY,
        date: new Date().toISOString().split('T')[0],
        note: ''
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Finance Tracker</h1>
          <p className="text-slate-500 dark:text-slate-400">Master your money, master your life.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsIncomeModalOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm transition-all text-sm"
          >
            + Income
          </button>
          <button 
            onClick={() => setIsExpenseModalOpen(true)}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-sm transition-all text-sm"
          >
            + Expense
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Monthly Income</p>
          <h3 className="text-3xl font-black text-green-500">${currentMonthData.totalIncome.toLocaleString()}</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Monthly Expenses</p>
          <h3 className="text-3xl font-black text-red-400">${currentMonthData.totalExpenses.toLocaleString()}</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-900 shadow-md bg-gradient-to-br from-white to-indigo-50/30 dark:from-slate-800 dark:to-slate-800">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Balance</p>
          <h3 className={`text-3xl font-black ${currentMonthData.balance >= 0 ? 'text-indigo-600 dark:text-indigo-400' : 'text-red-600'}`}>
            ${currentMonthData.balance.toLocaleString()}
          </h3>
        </div>
      </section>

      {/* Daily Tracking Calendar */}
      <section className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h2 className="text-xl font-bold dark:text-white mb-6">Daily Financial Overview</h2>
        <DailyFinanceCalendar expenses={expenses} incomes={incomes} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           <FinancialCharts expenses={expenses} incomes={incomes} />
           
           <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
             <h3 className="text-xl font-bold dark:text-white mb-4">Smart Insights</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
                 <p className="text-xs font-bold text-indigo-500 uppercase mb-1">Trends</p>
                 <p className="dark:text-slate-300 font-medium">{insights.comparisonMsg}</p>
               </div>
               <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-2xl">
                 <p className="text-xs font-bold text-orange-500 uppercase mb-1">Top Spend</p>
                 <p className="dark:text-slate-300 font-medium">
                   {insights.highest.total > 0 
                    ? `You spent the most on ${insights.highest.category} ($${insights.highest.total.toLocaleString()})` 
                    : "No spending data yet for this month."}
                 </p>
               </div>
             </div>
           </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-bold dark:text-white mb-6">Budgets</h3>
            <div className="space-y-6">
              {budgets.map(budget => {
                const spent = expenses
                  .filter(e => e.category === budget.category && new Date(e.date).getMonth() === currentMonth)
                  .reduce((acc, e) => acc + e.amount, 0);
                return (
                  <BudgetProgress key={budget.category} budget={budget} spent={spent} />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Expense Modal */}
      <Modal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} title="Add Expense">
        <form onSubmit={handleExpenseSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Amount ($)</label>
            <input 
              type="number" step="0.01" required
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
              value={newExpense.amount}
              onChange={e => setNewExpense({...newExpense, amount: e.target.value})}
              placeholder="Enter amount"
              autoFocus
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Category</label>
              <select 
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
                value={newExpense.category}
                onChange={e => setNewExpense({...newExpense, category: e.target.value as ExpenseCategory})}
              >
                {Object.values(ExpenseCategory).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Date</label>
              <input 
                type="date" required
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
                value={newExpense.date}
                onChange={e => setNewExpense({...newExpense, date: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Payment Type</label>
            <select 
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
              value={newExpense.paymentType}
              onChange={e => setNewExpense({...newExpense, paymentType: e.target.value as PaymentType})}
            >
              {Object.values(PaymentType).map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={newExpense.isNecessary}
              onChange={e => setNewExpense({...newExpense, isNecessary: e.target.checked})}
              id="isNecessary"
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="isNecessary" className="text-sm dark:text-slate-300">Necessary Expense</label>
          </div>
          <button type="submit" className="w-full py-4 bg-red-500 text-white rounded-xl font-bold mt-4 hover:bg-red-600 transition-colors">Save Expense</button>
        </form>
      </Modal>

      {/* Income Modal */}
      <Modal isOpen={isIncomeModalOpen} onClose={() => setIsIncomeModalOpen(false)} title="Add Income">
        <form onSubmit={handleIncomeSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Amount ($)</label>
            <input 
              type="number" step="0.01" required
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
              value={newIncome.amount}
              onChange={e => setNewIncome({...newIncome, amount: e.target.value})}
              placeholder="Enter amount"
              autoFocus
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Source</label>
              <select 
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
                value={newIncome.source}
                onChange={e => setNewIncome({...newIncome, source: e.target.value as IncomeSource})}
              >
                {Object.values(IncomeSource).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 dark:text-slate-300">Date</label>
              <input 
                type="date" required
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
                value={newIncome.date}
                onChange={e => setNewIncome({...newIncome, date: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Notes</label>
            <input 
              type="text"
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl dark:text-white"
              value={newIncome.note}
              onChange={e => setNewIncome({...newIncome, note: e.target.value})}
              placeholder="Optional notes"
            />
          </div>
          <button type="submit" className="w-full py-4 bg-green-600 text-white rounded-xl font-bold mt-4 hover:bg-green-700 transition-colors">Save Income</button>
        </form>
      </Modal>
    </div>
  );
};

export default FinanceView;
