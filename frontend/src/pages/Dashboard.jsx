import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useGroups } from '../contexts/GroupContext';
import GroupList from '../components/groups/GroupList';
import CreateGroup from '../components/groups/CreateGroup';
import JoinGroup from '../components/groups/JoinGroup';
import MonthlyExpenses from '../components/expenses/MonthlyExpenses';
import Button from '../components/common/Button';
import './Dashboard.css';

const Dashboard = () => {
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showJoinGroup, setShowJoinGroup] = useState(false);
  const { user, logout } = useAuth();
  const { groups } = useGroups();
  const navigate = useNavigate();

  const userGroups = groups.filter(group => 
    group.members?.includes(user.id)
  );

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-container">
          <h1>SplitSmart</h1>
          <div className="user-menu">
            <span className="user-greeting">Welcome, {user.username}!</span>
            <Button variant="text" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="dashboard-grid">
            <aside className="dashboard-left">
              <MonthlyExpenses userGroups={userGroups} />
            </aside>

            <section className="dashboard-right">
          <div className="dashboard-welcome">
            <h2>Your Groups</h2>
            <p>Manage your shared expenses and settlements.</p>
          </div>

          <div className="dashboard-stats">
            <div className="stat-card">
              <span className="stat-value">{userGroups.length}</span>
              <span className="stat-label">Active Groups</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">
                {userGroups.reduce((sum, g) => sum + (g.expenses?.length || 0), 0)}
              </span>
              <span className="stat-label">Total Expenses</span>
            </div>
          </div>

            <GroupList 
              groups={userGroups} 
              onGroupClick={(groupId) => navigate(`/group/${groupId}`)}
            />

            <div className="dashboard-actions">
              <Button 
                variant="secondary" 
                onClick={() => setShowJoinGroup(true)}
                icon="🔑"
              >
                Join via Code
              </Button>
              <Button 
                variant="primary" 
                onClick={() => setShowCreateGroup(true)}
                icon="+"
              >
                Create Group
              </Button>
            </div>
          </section>
        </div>
        </div>
      </main>

      <CreateGroup 
        isOpen={showCreateGroup} 
        onClose={() => setShowCreateGroup(false)} 
      />

      <JoinGroup 
        isOpen={showJoinGroup} 
        onClose={() => setShowJoinGroup(false)} 
      />
    </div>
  );
};

export default Dashboard;