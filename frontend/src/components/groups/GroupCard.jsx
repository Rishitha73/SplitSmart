import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import './Groups.css';

const GroupCard = ({ group, onClick }) => {
  const memberCount = group.members?.length || 1;
  const expenseCount = group.expenses?.length || 0;
  const createdDate = new Date(group.createdAt);
  
  return (
    <div className="group-card" onClick={onClick}>
      <div className="group-card-header">
        <h3 className="group-name">{group.name}</h3>
        <span className="group-code-badge">{group.code}</span>
      </div>
      
      {group.description && (
        <p className="group-description">{group.description}</p>
      )}
      
      <div className="group-stats">
        <div className="stat">
          <span className="stat-icon">👥</span>
          <span className="stat-value">{memberCount}</span>
          <span className="stat-label">members</span>
        </div>
        <div className="stat">
          <span className="stat-icon">💰</span>
          <span className="stat-value">{expenseCount}</span>
          <span className="stat-label">expenses</span>
        </div>
      </div>
      
      <div className="group-footer">
        <span className="created-date">
          Created {formatDistanceToNow(createdDate)} ago
        </span>
      </div>
    </div>
  );
};

export default GroupCard;