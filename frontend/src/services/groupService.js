import api from './api';

export const groupService = {
  getGroups: async () => {
    try {
      const response = await api.get('/groups');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getGroup: async (groupId) => {
    try {
      const response = await api.get(`/groups/${groupId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createGroup: async (groupData) => {
    try {
      const response = await api.post('/groups', groupData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateGroup: async (groupId, groupData) => {
    try {
      const response = await api.put(`/groups/${groupId}`, groupData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteGroup: async (groupId) => {
    try {
      const response = await api.delete(`/groups/${groupId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  joinGroup: async (code) => {
    try {
      const response = await api.post('/groups/join', { code });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  leaveGroup: async (groupId) => {
    try {
      const response = await api.post(`/groups/${groupId}/leave`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  addMember: async (groupId, email) => {
    try {
      const response = await api.post(`/groups/${groupId}/members`, { email });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  removeMember: async (groupId, memberId) => {
    try {
      const response = await api.delete(`/groups/${groupId}/members/${memberId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};