import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGroups } from '../contexts/GroupContext';
import { useAuth } from '../contexts/AuthContext';
import Sidebar from '../components/layout/Sidebar';
import ExpenseList from '../components/expenses/ExpenseList';
import BalanceSummary from '../components/balances/BalanceSummary';
import Button from '../components/common/Button';
import AddExpense from '../components/expenses/AddExpense';
import './GroupPage.css';

const GroupPage = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('expenses');
  const [group, setGroup] = useState(null);
  const [showAddExpense, setShowAddExpense] = useState(false);
  
  const { getGroup } = useGroups();
  const { user, getUserById } = useAuth();

  useEffect(() => {
    const groupData = getGroup(groupId);
    if (groupData) {
      setGroup(groupData);
    } else {
      navigate('/dashboard');
    }
  }, [groupId, getGroup, navigate]);

  if (!group) return null;

  const isMember = group.members?.includes(user.id);

  if (!isMember) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="group-page">
      <header className="group-header">
        <div className="group-header-container">
          <button className="back-button" onClick={() => navigate('/dashboard')}>
            ← Back to all groups
          </button>
          <div className="group-info">
            <h1 className="group-title">{group.name}</h1>
            <span className="group-code">Code: {group.code}</span>
          </div>
        </div>
      </header>

      <div className="group-layout">
        <Sidebar groupId={groupId} activeTab={activeTab} onSelect={setActiveTab} />

        <main className="group-content center-content">
          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-card">
                <h2>Overview</h2>
                <p>{group.description || 'No description provided.'}</p>
              </div>
            )}

            {activeTab === 'expenses' && (
              <ExpenseList groupId={groupId} />
            )}

            {activeTab === 'balances' && (
              <BalanceSummary groupId={groupId} />
            )}

            {activeTab === 'members' && (
              <div className="members-list">
                <h2>Members</h2>
                <ul>
                  {group.members.map(memberId => {
                    const member = getUserById ? getUserById(memberId) : null;
                    const label = member
                      ? (member.id === user.id ? 'You' : (member.username || member.email || member.id))
                      : (memberId === user.id ? 'You' : memberId);
                    return (
                      <li key={memberId}>{label}</li>
                    );
                  })}
                </ul>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-panel">
                <h2>Settings</h2>
                <p>Group settings will appear here.</p>
              </div>
            )}
          </div>
        </main>

        <aside className="group-actions">
          <div className="actions-card">
            <h3>Quick Actions</h3>
            <div className="actions-list">
              <Button variant="primary" onClick={() => setShowAddExpense(true)} icon="+">
                Add Expense
              </Button>
              <Button variant="secondary" onClick={() => setActiveTab('members')}>
                View Members
              </Button>
              <Button variant="text" onClick={() => setActiveTab('settings')}>
                Settings
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {showAddExpense && (
        <AddExpense groupId={groupId} onClose={() => setShowAddExpense(false)} />
      )}
    </div>
  );
};

export default GroupPage;