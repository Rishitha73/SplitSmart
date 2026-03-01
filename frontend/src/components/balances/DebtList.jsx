import React from 'react';
import Button from '../common/Button';
import './Balances.css';
import { formatCurrency } from '../../utils/formatters';

const DebtList = ({ debts, onSettle, getMemberName }) => {
  if (!debts || debts.length === 0) {
    return (
      <div className="debt-list-empty">
        <div className="empty-icon">✅</div>
        <h3>All settled up!</h3>
        <p>There are no pending debts in this group.</p>
      </div>
    );
  }

  return (
    <div className="debt-list">
      <h3>Pending Debts</h3>
      <div className="debts-container">
        {debts.map((debt, index) => (
          <div key={index} className="debt-item">
            <div className="debt-info">
              <div className="debt-arrow">⬇️</div>
              <div className="debt-details">
                <span className="debt-from">{getMemberName(debt.from)}</span>
                <span className="debt-arrow-icon">→</span>
                <span className="debt-to">{getMemberName(debt.to)}</span>
              </div>
              <div className="debt-amount-wrapper">
                <span className="debt-amount-label">owes</span>
                <span className="debt-amount-value">{formatCurrency(debt.amount)}</span>
              </div>
            </div>
            <Button 
              variant="primary" 
              size="small"
              onClick={() => onSettle(debt)}
            >
              Settle Up
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DebtList;