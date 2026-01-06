
import React, { useMemo } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from 'recharts';
import { Expense, Income, ExpenseCategory } from '../../types';

interface FinancialChartsProps {
  expenses: Expense[];
  incomes: Income[];
}

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#64748b'];

const FinancialCharts: React.FC<FinancialChartsProps> = ({ expenses, incomes }) => {
  const currentMonth = new Date().getMonth();
  
  const pieData = useMemo(() => {
    const monthlyExpenses = expenses.filter(e => new Date(e.date).getMonth() === currentMonth);
    const totalsByCat = Object.values(ExpenseCategory).map(cat => ({
      name: cat,
      value: monthlyExpenses.filter(e => e.category === cat).reduce((acc, e) => acc + e.amount, 0)
    })).filter(item => item.value > 0);
    return totalsByCat;
  }, [expenses, currentMonth]);

  const barData = useMemo(() => {
    // Last 6 months
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const m = d.getMonth();
      const y = d.getFullYear();
      
      const exp = expenses.filter(e => {
        const ed = new Date(e.date);
        return ed.getMonth() === m && ed.getFullYear() === y;
      }).reduce((acc, e) => acc + e.amount, 0);

      const inc = incomes.filter(inc => {
        const id = new Date(inc.date);
        return id.getMonth() === m && id.getFullYear() === y;
      }).reduce((acc, inc) => acc + inc.amount, 0);

      data.push({
        name: d.toLocaleString('default', { month: 'short' }),
        Income: inc,
        Expenses: exp
      });
    }
    return data;
  }, [expenses, incomes]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-bold dark:text-white mb-4">Expenses by Category</h3>
        <div className="h-[250px] w-full">
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400">No data this month</div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-bold dark:text-white mb-4">Cash Flow History</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none' }} />
              <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={12} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinancialCharts;
