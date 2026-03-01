import React, { useState } from 'react';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';
import './Balances.css';
import { formatCurrency } from '../../utils/formatters';

const Settlement = ({ debt, onClose, groupId, getMemberName, getMemberUPI }) => {
  const [amount, setAmount] = useState(debt.amount);
  const [method, setMethod] = useState('cash');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const copyToClipboard = async (text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      // optional: toast or small feedback handled elsewhere
    } catch (err) {
      // ignore
    }
  };

  const handleTransfer = () => {
    const recipientUpi = getMemberUPI ? getMemberUPI(debt.to) : '';
    if (!recipientUpi) return;
    const payeeName = getMemberName ? getMemberName(debt.to) : '';
    const amountParam = Number(amount || debt.amount).toFixed(2);
    const noteParam = note || 'SplitSmart settlement';

    const upiUrl = `upi://pay?pa=${encodeURIComponent(recipientUpi)}&pn=${encodeURIComponent(payeeName)}&am=${encodeURIComponent(amountParam)}&cu=INR&tn=${encodeURIComponent(noteParam)}`;

    window.location.href = upiUrl;
  };

  const handleSettle = async () => {
    setLoading(true);
    // In a real app, this would make an API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
    onClose();
  };

  return (
    <Modal 
      isOpen={true} 
      onClose={onClose}
      title="Settle Debt"
      size="small"
    >
      <div className="settlement-content">
        <div className="settlement-summary">
          <div className="settlement-users">
            <span className="settlement-from">{getMemberName(debt.from)}</span>
            <span className="settlement-arrow">→</span>
            <span className="settlement-to">{getMemberName(debt.to)}</span>
          </div>
          <div className="settlement-amount">
            <span className="amount-label">Amount:</span>
            <span className="amount-value">{formatCurrency(debt.amount)}</span>
          </div>
        </div>

        <div className="settlement-form">
          <Input
            label="Settlement Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value))}
            step="0.01"
            min="0.01"
            max={debt.amount}
          />

          <div className="form-group">
            <label>Settlement Method</label>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
              <option value="bank">Bank Transfer</option>
              <option value="other">Other</option>
            </select>
          </div>

          <Input
            label="Note (Optional)"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Paid via Google Pay"
          />

          {method === 'upi' && (
            <div className="form-group upi-section">
              <label>Recipient UPI</label>
              <div className="upi-row">
                <input className="upi-input" type="text" readOnly value={getMemberUPI ? getMemberUPI(debt.to) : ''} />
                <Button variant="secondary" size="small" onClick={() => copyToClipboard(getMemberUPI ? getMemberUPI(debt.to) : '')}>
                  Copy
                </Button>
                <Button variant="primary" size="small" onClick={handleTransfer}>
                  Transfer
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="settlement-actions">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handleSettle}
            loading={loading}
          >
            Confirm Settlement
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default Settlement;