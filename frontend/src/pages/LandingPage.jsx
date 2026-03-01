import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import Button from '../components/common/Button';
import './LandingPage.css';

const LandingPage = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">💰</span>
            <span className="logo-text">SplitSmart</span>
          </div>
          <div className="nav-buttons">
            <Button 
              variant="text" 
              onClick={() => {
                setIsLogin(true);
                setShowAuth(true);
              }}
            >
              Log In
            </Button>
            <Button 
              variant="primary" 
              onClick={() => {
                setIsLogin(false);
                setShowAuth(true);
              }}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      <main className="landing-main">
        <div className="hero-section">
          <h1>Split bills with friends,<br />not friendships.</h1>
          <p className="hero-subtitle">
            Track shared expenses, settle debts automatically, and never worry 
            about who owes who. Perfect for trips, housemates, and group events.
          </p>
          
          <div className="hero-cta">
            <Button 
              variant="primary" 
              size="large"
              onClick={() => {
                setIsLogin(false);
                setShowAuth(true);
              }}
            >
              Get Started
            </Button>
          </div>
        </div>

        <div className="features-section">
          <h2>Why choose SplitSmart?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy Logging</h3>
              <p>Add expenses in seconds with automatic currency conversion.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Smart Splits</h3>
              <p>Split equally or set exact amounts for every person.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-time Balances</h3>
              <p>See who owes what at a glance with automatic calculations.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Easy Settlement</h3>
              <p>Settle debts with integrated payment options.</p>
            </div>
          </div>
        </div>
      </main>

      {showAuth && (
        <div className="auth-modal">
          <div className="auth-modal-content">
            <button className="auth-modal-close" onClick={() => setShowAuth(false)}>×</button>
            {isLogin ? (
              <Login onToggleForm={() => setIsLogin(false)} />
            ) : (
              <Register onToggleForm={() => setIsLogin(true)} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;