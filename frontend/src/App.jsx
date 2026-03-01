import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { GroupProvider } from './contexts/GroupContext';
import { ExpenseProvider } from './contexts/ExpenseContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import GroupPage from './pages/GroupPage';
import ExpensesPage from './pages/ExpensesPage';
import BalancesPage from './pages/BalancesPage';
import SettingsPage from './pages/SettingsPage';
import PrivateRoute from './components/auth/PrivateRoute';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <GroupProvider>
          <ExpenseProvider>
            <div className="App">
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                  success: {
                    duration: 3000,
                    iconTheme: {
                      primary: '#4CAF50',
                      secondary: '#fff',
                    },
                  },
                  error: {
                    duration: 4000,
                    iconTheme: {
                      primary: '#f44336',
                      secondary: '#fff',
                    },
                  },
                }}
              />
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                } />
                <Route path="/group/:groupId" element={
                  <PrivateRoute>
                    <GroupPage />
                  </PrivateRoute>
                } />
                <Route path="/group/:groupId/expenses" element={
                  <PrivateRoute>
                    <ExpensesPage />
                  </PrivateRoute>
                } />
                <Route path="/group/:groupId/balances" element={
                  <PrivateRoute>
                    <BalancesPage />
                  </PrivateRoute>
                } />
                <Route path="/group/:groupId/settings" element={
                  <PrivateRoute>
                    <SettingsPage />
                  </PrivateRoute>
                } />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </ExpenseProvider>
        </GroupProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;