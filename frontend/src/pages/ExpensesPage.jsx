import React from 'react';
import { useParams } from 'react-router-dom';
import ExpenseList from '../components/expenses/ExpenseList';
import './ExpensesPage.css';

const ExpensesPage = () => {
  const { groupId } = useParams();

  return (
    <div className="expenses-page">
      <div className="expenses-page-header">
        <h2>All Expenses</h2>
        <p className="expenses-page-subtitle">Track and manage all your group expenses</p>
      </div>
      <ExpenseList groupId={groupId} />
    </div>
  );
};

export default ExpensesPage;