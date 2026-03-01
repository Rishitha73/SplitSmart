import React from 'react';
import { format } from 'date-fns';
import './Expenses.css';
import { formatCurrency } from '../../utils/formatters';

const ExpenseItem = ({ expense }) => {
  const {
    description,
    amount,
    date,
    category,
    paidBy,
    splits
  } = expense;

  const getCategoryIcon = (cat) => {
    const icons = {
      'Food & Drink': '🍔',
      'Transport': '🚗',
      'Shopping': '🛍️',
      'Entertainment': '🎬',
      'Other': '📦'
    };
    return icons[cat] || '💰';
  };

  const numberOfPeople = Object.keys(splits).length;

  return (
    <div className="expense-item">
      <div className="expense-item-left">
        <div className="expense-category-icon">
          {getCategoryIcon(category)}
        </div>
        <div className="expense-details">
          <h4 className="expense-description">{description}</h4>
          <div className="expense-meta">
            <span className="expense-date">{format(new Date(date), 'MMM d, yyyy')}</span>
            <span className="expense-category">{category}</span>
            <span className="expense-split">
              Split between {numberOfPeople} {numberOfPeople === 1 ? 'person' : 'people'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="expense-item-right">
        <span className="expense-amount">{formatCurrency(amount)}</span>
        <span className="expense-paid-by">
          Paid by {paidBy === 'currentUser' ? 'You' : paidBy}
        </span>
      </div>
    </div>
  );
};

export default ExpenseItem;