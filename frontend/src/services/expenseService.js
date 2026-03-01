import api from './api';

export const expenseService = {
  getExpenses: async (groupId) => {
    try {
      const response = await api.get(`/groups/${groupId}/expenses`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getExpense: async (expenseId) => {
    try {
      const response = await api.get(`/expenses/${expenseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createExpense: async (groupId, expenseData) => {
    try {
      const response = await api.post(`/groups/${groupId}/expenses`, expenseData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateExpense: async (expenseId, expenseData) => {
    try {
      const response = await api.put(`/expenses/${expenseId}`, expenseData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteExpense: async (expenseId) => {
    try {
      const response = await api.delete(`/expenses/${expenseId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getBalances: async (groupId) => {
    try {
      const response = await api.get(`/groups/${groupId}/balances`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  settleDebt: async (groupId, settlementData) => {
    try {
      const response = await api.post(`/groups/${groupId}/settle`, settlementData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};