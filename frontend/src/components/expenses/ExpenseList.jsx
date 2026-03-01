import React, { useState } from 'react';
import { useExpenses } from '../../contexts/ExpenseContext';
import ExpenseItem from './ExpenseItem';
import AddExpense from './AddExpense';
import Button from '../common/Button';
import './Expenses.css';
import { formatCurrency } from '../../utils/formatters';

const ExpenseList = ({ groupId }) => {
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [filter, setFilter] = useState('all');
  const { getGroupExpenses } = useExpenses();
  
  const expenses = getGroupExpenses(groupId);

  const filteredExpenses = expenses.filter(expense => {
    if (filter === 'all') return true;
    if (filter === 'recent') {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      return new Date(expense.date) >= oneWeekAgo;
    }
    return true;
  });

  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="expense-list-container">
      <div className="expense-header">
        <div className="expense-title-section">
          <h2>Expenses</h2>
          <span className="expense-count">{filteredExpenses.length} transactions</span>
        </div>
        
        <div className="expense-actions">
          <select 
            className="expense-filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Expenses</option>
            <option value="recent">Last 7 Days</option>
          </select>
          
          <Button 
            variant="primary" 
            onClick={() => setShowAddExpense(true)}
            icon="+"
          >
            Add Expense
          </Button>
        </div>
      </div>

      {filteredExpenses.length > 0 && (
        <div className="expense-total">
          <span>Total:</span>
          <span className="total-amount">{formatCurrency(totalAmount)}</span>
        </div>
      )}

      <div className="expense-list">
        {filteredExpenses.length > 0 ? (
          filteredExpenses.map(expense => (
            <ExpenseItem key={expense.id} expense={expense} />
          ))
        ) : (
          <div className="no-expenses">
            <div className="no-expenses-icon">💰</div>
            <h3>No expenses yet</h3>
            <p>Add the first expense to start tracking who owes what.</p>
            <Button 
              variant="primary" 
              onClick={() => setShowAddExpense(true)}
            >
              + Add Expense
            </Button>
          </div>
        )}
      </div>

      {showAddExpense && (
        <AddExpense 
          groupId={groupId} 
          onClose={() => setShowAddExpense(false)}
        />
      )}
    </div>
  );
};

export default ExpenseList;