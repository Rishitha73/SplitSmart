import React, { useState } from 'react';
import './Expenses.css';
import { formatCurrency } from '../../utils/formatters';

const SplitCalculator = ({ totalAmount, members, onSplitCalculated }) => {
  const [customSplits, setCustomSplits] = useState({});

  const calculateEqualSplit = () => {
    const equalShare = totalAmount / members.length;
    const splits = {};
    members.forEach(member => {
      splits[member] = equalShare;
    });
    onSplitCalculated(splits);
  };

  const calculatePercentageSplit = (percentages) => {
    const splits = {};
    members.forEach(member => {
      splits[member] = (totalAmount * percentages[member]) / 100;
    });
    onSplitCalculated(splits);
  };

  const calculateCustomSplit = (amounts) => {
    const total = Object.values(amounts).reduce((sum, val) => sum + val, 0);
    if (Math.abs(total - totalAmount) < 0.01) {
      onSplitCalculated(amounts);
    } else {
      alert('Split amounts must equal the total amount');
    }
  };

  return (
    <div className="split-calculator">
      <h4>Split Calculator</h4>
      <div className="calculator-actions">
        <button onClick={calculateEqualSplit} className="calc-btn">
          Equal Split ({formatCurrency(totalAmount / members.length)} each)
        </button>
      </div>
    </div>
  );
};

export default SplitCalculator;