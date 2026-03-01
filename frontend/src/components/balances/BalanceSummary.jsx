import React, { useEffect, useState } from 'react';
import { useExpenses } from '../../contexts/ExpenseContext';
import { useGroups } from '../../contexts/GroupContext';
import { useAuth } from '../../contexts/AuthContext';
import DebtList from './DebtList';
import Settlement from './Settlement';
import Button from '../common/Button';
import './Balances.css';
import { formatCurrency } from '../../utils/formatters';

const BalanceSummary = ({ groupId }) => {
  const [balances, setBalances] = useState({});
  const [simplifiedDebts, setSimplifiedDebts] = useState([]);
  const [showSettlement, setShowSettlement] = useState(false);
  const [selectedDebt, setSelectedDebt] = useState(null);
  
  const { calculateBalances, getSimplifiedDebts } = useExpenses();
  const { getGroup } = useGroups();
  const { user, getUserById } = useAuth();

  useEffect(() => {
    const groupBalances = calculateBalances(groupId);
    setBalances(groupBalances);
    
    const debts = getSimplifiedDebts(groupId);
    setSimplifiedDebts(debts);
  }, [groupId, calculateBalances, getSimplifiedDebts]);

  const handleSettle = (debt) => {
    setSelectedDebt(debt);
    setShowSettlement(true);
  };

  const getMemberName = (memberId) => {
    if (memberId === user.id) return 'You';
    return `User ${memberId.slice(0, 4)}`;
  };

  const getMemberUPI = (memberId) => {
    const member = getUserById ? getUserById(memberId) : null;
    return member && member.upi ? member.upi : '';
  };

  const currentUserBalance = balances[user.id] || 0;
  const totalBalance = Object.values(balances).reduce((sum, val) => sum + Math.abs(val), 0) / 2;

  return (
    <div className="balance-summary">
      <div className="balance-header">
        <h2>Balances</h2>
        <p className="balance-subtitle">Summary of who owes whom in this group</p>
      </div>

      <div className="balance-cards">
        <div className="balance-card">
          <div className="balance-card-icon">💰</div>
          <div className="balance-card-content">
            <span className="balance-card-label">Total Outstanding</span>
            <span className="balance-card-value">{formatCurrency(totalBalance)}</span>
          </div>
        </div>

        <div className={`balance-card ${currentUserBalance > 0 ? 'positive' : currentUserBalance < 0 ? 'negative' : ''}`}>
          <div className="balance-card-icon">
            {currentUserBalance > 0 ? '📤' : currentUserBalance < 0 ? '📥' : '✅'}
          </div>
          <div className="balance-card-content">
            <span className="balance-card-label">
              {currentUserBalance > 0 ? 'You are owed' : currentUserBalance < 0 ? 'You owe' : 'You are settled'}
            </span>
            <span className="balance-card-value">
              {formatCurrency(Math.abs(currentUserBalance))}
            </span>
          </div>
        </div>
      </div>

      <div className="detailed-balances">
        <h3>Detailed Balances</h3>
        <div className="balances-list">
          {Object.entries(balances).map(([memberId, balance]) => {
            if (memberId === user.id) return null;
            return (
              <div key={memberId} className="balance-item">
                <span className="member-name">{getMemberName(memberId)}</span>
                <span className={`balance-amount ${balance > 0 ? 'positive' : balance < 0 ? 'negative' : ''}`}>
                  {balance > 0 ? 'gets back' : balance < 0 ? 'owes' : 'settled'} {formatCurrency(Math.abs(balance))}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <DebtList 
        debts={simplifiedDebts} 
        onSettle={handleSettle}
        getMemberName={getMemberName}
      />

      {showSettlement && (
        <Settlement
          debt={selectedDebt}
          onClose={() => {
            setShowSettlement(false);
            setSelectedDebt(null);
          }}
          groupId={groupId}
          getMemberName={getMemberName}
          getMemberUPI={getMemberUPI}
        />
      )}
    </div>
  );
};

export default BalanceSummary;