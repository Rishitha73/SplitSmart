import React from 'react';
import './Layout.css';

const Sidebar = ({ groupId, activeTab, onSelect }) => {
  const menuItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'expenses', icon: '💰', label: 'Expenses' },
    { id: 'balances', icon: '⚖️', label: 'Balances' },
    { id: 'members', icon: '👥', label: 'Members' },
    { id: 'settings', icon: '⚙️', label: 'Settings' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map(item => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onSelect && onSelect(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;