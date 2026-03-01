import React from 'react';
import { useParams } from 'react-router-dom';
import BalanceSummary from '../components/balances/BalanceSummary';
import './BalancesPage.css';

const BalancesPage = () => {
  const { groupId } = useParams();

  return (
    <div className="balances-page">
      <div className="balances-page-header">
        <h2>Settlement Overview</h2>
        <p className="balances-page-subtitle">Track who owes whom and settle debts</p>
      </div>
      <BalanceSummary groupId={groupId} />
    </div>
  );
};

export default BalancesPage;