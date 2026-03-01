import React from 'react';
import './Expenses.css';
import { formatCurrency } from '../../utils/formatters';

const SplitOptions = ({
  splitType,
  onSplitTypeChange,
  members,
  splits,
  onSplitChange,
  totalAmount
}) => {
  return (
    <div className="split-options">
      <div className="split-type-selector">
        <label>How to split?</label>
        <div className="split-type-buttons">
          <button
            type="button"
            className={`split-type-btn ${splitType === 'equal' ? 'active' : ''}`}
            onClick={() => onSplitTypeChange('equal')}
          >
            Split Equally
          </button>
          <button
            type="button"
            className={`split-type-btn ${splitType === 'exact' ? 'active' : ''}`}
            onClick={() => onSplitTypeChange('exact')}
          >
            Exact Amounts
          </button>
        </div>
      </div>
      
      <div className="split-details">
        <p className="split-info">
          {splitType === 'equal' 
            ? 'Everyone pays an equal share.' 
            : 'Enter exact amounts for each person.'}
        </p>
        
        <div className="splits-list">
          {members.map(memberId => (
            <div key={memberId} className="split-item">
              <span className="member-name">
                {memberId === 'currentUser' ? 'You' : `User ${memberId.slice(0, 4)}`}
              </span>
              
              {splitType === 'equal' ? (
                <span className="split-amount">
                  {formatCurrency(totalAmount / members.length)}
                </span>
              ) : (
                <input
                  type="number"
                  value={splits[memberId] || 0}
                  onChange={(e) => onSplitChange(memberId, e.target.value)}
                  step="0.01"
                  min="0"
                  className="split-input"
                />
              )}
            </div>
          ))}
        </div>
        
        {splitType === 'equal' && (
          <p className="split-note">
            {members.length} people will owe ~{formatCurrency(totalAmount / members.length)} each
          </p>
        )}
      </div>
    </div>
  );
};

export default SplitOptions;