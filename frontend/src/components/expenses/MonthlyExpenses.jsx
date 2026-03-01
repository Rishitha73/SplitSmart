import React from 'react';
import { useExpenses } from '../../contexts/ExpenseContext';
import { formatCurrency } from '../../utils/formatters';
import './Expenses.css';

const MonthlyExpenses = ({ userGroups }) => {
  const { expenses } = useExpenses();

  // Collect expenses for the user's groups and filter by current month
  const groupIds = userGroups.map(g => g.id);
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const monthly = expenses.filter(e => {
    if (!groupIds.includes(e.groupId)) return false;
    const d = new Date(e.date || e.createdAt || e.updatedAt);
    return d.getMonth() === month && d.getFullYear() === year;
  }).sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));

  const total = monthly.reduce((s, e) => s + (e.amount || 0), 0);

  return (
    <div className="monthly-expenses">
      <div className="monthly-header">
        <h3>This Month</h3>
      </div>

      <div className="monthly-total">{formatCurrency(total)}</div>
    </div>
  );
};

export default MonthlyExpenses;
