import React from 'react';
import GroupCard from './GroupCard';
import './Groups.css';

const GroupList = ({ groups, onGroupClick }) => {
  if (!groups || groups.length === 0) {
    return (
      <div className="group-list-empty">
        <div className="empty-icon">👥</div>
        <h3>No Groups Yet</h3>
        <p>Create your first group to start splitting expenses</p>
      </div>
    );
  }

  return (
    <div className="group-list">
      {groups.map(group => (
        <GroupCard 
          key={group.id} 
          group={group} 
          onClick={() => onGroupClick(group.id)}
        />
      ))}
    </div>
  );
};

export default GroupList;