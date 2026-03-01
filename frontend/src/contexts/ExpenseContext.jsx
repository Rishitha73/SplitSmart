import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const ExpenseContext = createContext();

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedExpenses = localStorage.getItem('splitsmart_expenses');
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses));
    }
    setLoading(false);
  }, []);

  const addExpense = async (groupId, expenseData) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));

      const newExpense = {
        id: uuidv4(),
        groupId,
        ...expenseData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedExpenses = [...expenses, newExpense];
      setExpenses(updatedExpenses);
      localStorage.setItem('splitsmart_expenses', JSON.stringify(updatedExpenses));
      
      toast.success('Expense added successfully!');
      return newExpense;
    } catch (error) {
      toast.error('Failed to add expense');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const updateExpense = (expenseId, updates) => {
    const updatedExpenses = expenses.map(expense => {
      if (expense.id === expenseId) {
        return {
          ...expense,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return expense;
    });

    setExpenses(updatedExpenses);
    localStorage.setItem('splitsmart_expenses', JSON.stringify(updatedExpenses));
    toast.success('Expense updated');
  };

  const deleteExpense = (expenseId) => {
    const updatedExpenses = expenses.filter(e => e.id !== expenseId);
    setExpenses(updatedExpenses);
    localStorage.setItem('splitsmart_expenses', JSON.stringify(updatedExpenses));
    toast.success('Expense deleted');
  };

  const getGroupExpenses = (groupId) => {
    return expenses
      .filter(expense => expense.groupId === groupId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const calculateBalances = (groupId) => {
    const groupExpenses = getGroupExpenses(groupId);
    const balances = {};

    groupExpenses.forEach(expense => {
      const { paidBy, amount, splits } = expense;
      
      // Initialize if not exists
      if (!balances[paidBy]) balances[paidBy] = 0;
      
      // Add the full amount to payer
      balances[paidBy] += amount;

      // Subtract each person's share
      Object.entries(splits).forEach(([userId, shareAmount]) => {
        if (!balances[userId]) balances[userId] = 0;
        balances[userId] -= shareAmount;
      });
    });

    return balances;
  };

  const getSimplifiedDebts = (groupId) => {
    const balances = calculateBalances(groupId);
    const debts = [];
    
    const creditors = [];
    const debtors = [];

    // Separate creditors and debtors
    Object.entries(balances).forEach(([userId, balance]) => {
      if (balance > 0.01) {
        creditors.push({ userId, amount: balance });
      } else if (balance < -0.01) {
        debtors.push({ userId, amount: -balance });
      }
    });

    // Sort by amount (largest first)
    creditors.sort((a, b) => b.amount - a.amount);
    debtors.sort((a, b) => b.amount - a.amount);

    // Simplify debts
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      
      const amount = Math.min(debtor.amount, creditor.amount);
      
      if (amount > 0.01) {
        debts.push({
          from: debtor.userId,
          to: creditor.userId,
          amount: Math.round(amount * 100) / 100
        });
      }
      
      debtor.amount -= amount;
      creditor.amount -= amount;
      
      if (debtor.amount < 0.01) i++;
      if (creditor.amount < 0.01) j++;
    }

    return debts;
  };

  const getTotalSpent = (groupId, userId) => {
    const groupExpenses = getGroupExpenses(groupId);
    return groupExpenses
      .filter(expense => expense.paidBy === userId)
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getTotalOwed = (groupId, userId) => {
    const groupExpenses = getGroupExpenses(groupId);
    let total = 0;
    
    groupExpenses.forEach(expense => {
      if (expense.splits[userId]) {
        total += expense.splits[userId];
      }
    });
    
    return total;
  };

  const value = {
    expenses,
    loading,
    addExpense,
    updateExpense,
    deleteExpense,
    getGroupExpenses,
    calculateBalances,
    getSimplifiedDebts,
    getTotalSpent,
    getTotalOwed
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};