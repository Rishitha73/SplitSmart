import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const GroupContext = createContext();

export const useGroups = () => {
  const context = useContext(GroupContext);
  if (!context) {
    throw new Error('useGroups must be used within a GroupProvider');
  }
  return context;
};

export const GroupProvider = ({ children }) => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedGroups = localStorage.getItem('splitsmart_groups');
    if (storedGroups) {
      setGroups(JSON.parse(storedGroups));
    }
    setLoading(false);
  }, []);

  const generateGroupCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const createGroup = async (groupData) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newGroup = {
        id: uuidv4(),
        code: generateGroupCode(),
        ...groupData,
        members: [groupData.createdBy],
        expenses: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedGroups = [...groups, newGroup];
      setGroups(updatedGroups);
      localStorage.setItem('splitsmart_groups', JSON.stringify(updatedGroups));
      
      toast.success('Group created successfully!');
      return newGroup;
    } catch (error) {
      toast.error('Failed to create group');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const joinGroup = async (code, userId) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const group = groups.find(g => g.code === code);
      
      if (!group) {
        toast.error('Group not found');
        return null;
      }

      if (group.members.includes(userId)) {
        toast.error('You are already a member of this group');
        return null;
      }

      const updatedGroup = {
        ...group,
        members: [...group.members, userId],
        updatedAt: new Date().toISOString()
      };

      const updatedGroups = groups.map(g => 
        g.id === group.id ? updatedGroup : g
      );

      setGroups(updatedGroups);
      localStorage.setItem('splitsmart_groups', JSON.stringify(updatedGroups));
      
      toast.success('Joined group successfully!');
      return updatedGroup;
    } catch (error) {
      toast.error('Failed to join group');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getGroup = (groupId) => {
    return groups.find(g => g.id === groupId);
  };

  const updateGroup = (groupId, updates) => {
    const updatedGroups = groups.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return group;
    });

    setGroups(updatedGroups);
    localStorage.setItem('splitsmart_groups', JSON.stringify(updatedGroups));
  };

  const deleteGroup = (groupId) => {
    const updatedGroups = groups.filter(g => g.id !== groupId);
    setGroups(updatedGroups);
    localStorage.setItem('splitsmart_groups', JSON.stringify(updatedGroups));
    toast.success('Group deleted');
  };

  const leaveGroup = (groupId, userId) => {
    const group = getGroup(groupId);
    if (!group) return;

    const updatedGroup = {
      ...group,
      members: group.members.filter(id => id !== userId),
      updatedAt: new Date().toISOString()
    };

    const updatedGroups = groups.map(g => 
      g.id === groupId ? updatedGroup : g
    );

    setGroups(updatedGroups);
    localStorage.setItem('splitsmart_groups', JSON.stringify(updatedGroups));
    toast.success('Left group successfully');
  };

  const value = {
    groups,
    loading,
    createGroup,
    joinGroup,
    getGroup,
    updateGroup,
    deleteGroup,
    leaveGroup
  };

  return (
    <GroupContext.Provider value={value}>
      {children}
    </GroupContext.Provider>
  );
};