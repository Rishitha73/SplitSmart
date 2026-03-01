import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('splitsmart_user');
    const storedUsers = localStorage.getItem('splitsmart_users');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock validation: attempt to find existing registered user
      if (username && password) {
        const found = users.find(u => u.username === username);
        if (found) {
          setUser(found);
          localStorage.setItem('splitsmart_user', JSON.stringify(found));
          toast.success('Logged in successfully!');
          return { success: true };
        }

        // If not found, create a transient user (like before)
        const userData = {
          id: 'user_' + Math.random().toString(36).substr(2, 9),
          username,
          email: `${username}@example.com`,
          createdAt: new Date().toISOString()
        };

        setUser(userData);
        localStorage.setItem('splitsmart_user', JSON.stringify(userData));
        toast.success('Logged in successfully!');
        return { success: true };
      }

      throw new Error('Invalid credentials');
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        ...userData,
        createdAt: new Date().toISOString()
      };
      
      // Persist to users list and set as current user
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem('splitsmart_users', JSON.stringify(updatedUsers));

      setUser(newUser);
      localStorage.setItem('splitsmart_user', JSON.stringify(newUser));
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('splitsmart_user');
    toast.success('Logged out successfully');
  };

  const getUserById = (id) => {
    return users.find(u => u.id === id) || null;
  };

  const value = {
    user,
    users,
    loading,
    login,
    register,
    logout,
    getUserById,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};