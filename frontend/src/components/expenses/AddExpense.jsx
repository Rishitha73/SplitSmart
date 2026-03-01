import React, { useState, useEffect } from 'react';
import { useExpenses } from '../../contexts/ExpenseContext';
import { useGroups } from '../../contexts/GroupContext';
import { formatCurrency } from '../../utils/formatters';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';
import SplitOptions from './SplitOptions';
import './Expenses.css';

const AddExpense = ({ groupId, onClose }) => {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Food & Drink',
    splitType: 'equal'
  });
  const [splits, setSplits] = useState({});
  const [members, setMembers] = useState([]);
  const [errors, setErrors] = useState({});
  
  const { addExpense } = useExpenses();
  const { getGroup } = useGroups();
  const { user } = useAuth();

  useEffect(() => {
    const group = getGroup(groupId);
    if (group) {
      setMembers(group.members);
      // Initialize splits
      const initialSplits = {};
      group.members.forEach(member => {
        initialSplits[member] = 0;
      });
      setSplits(initialSplits);
    }
  }, [groupId, getGroup]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (name === 'amount' && formData.splitType === 'equal') {
      updateEqualSplits(parseFloat(value) || 0);
    }
  };

  const updateEqualSplits = (totalAmount) => {
    if (members.length > 0) {
      const equalShare = totalAmount / members.length;
      const newSplits = {};
      members.forEach(member => {
        newSplits[member] = equalShare;
      });
      setSplits(newSplits);
    }
  };

  const handleSplitTypeChange = (type) => {
    setFormData(prev => ({ ...prev, splitType: type }));
    if (type === 'equal') {
      updateEqualSplits(parseFloat(formData.amount) || 0);
    }
  };

  const handleSplitChange = (memberId, value) => {
    setSplits(prev => ({
      ...prev,
      [memberId]: parseFloat(value) || 0
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    const totalSplit = Object.values(splits).reduce((sum, val) => sum + val, 0);
    if (Math.abs(totalSplit - parseFloat(formData.amount)) > 0.01) {
      newErrors.splits = 'Split total must equal the expense amount';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      addExpense(groupId, {
        ...formData,
        amount: parseFloat(formData.amount),
        paidBy: user.id,
        splits
      });
      onClose();
    } else {
      setErrors(newErrors);
    }
  };

  const totalSplit = Object.values(splits).reduce((sum, val) => sum + val, 0);

  return (
    <Modal 
      isOpen={true} 
      onClose={onClose}
      title="Add an Expense"
      size="medium"
    >
      <form onSubmit={handleSubmit} className="expense-form">
        <Input
          label="Description"
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          error={errors.description}
          placeholder="Dinner at Joe's"
          required
        />
        
        <div className="form-row">
          <Input
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
          
          <Input
            label="Amount"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            error={errors.amount}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select 
              name="category" 
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Food & Drink">Food & Drink</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        
        <SplitOptions
          splitType={formData.splitType}
          onSplitTypeChange={handleSplitTypeChange}
          members={members}
          splits={splits}
          onSplitChange={handleSplitChange}
          totalAmount={parseFloat(formData.amount) || 0}
        />
        
        {errors.splits && (
          <div className="error-message">{errors.splits}</div>
        )}
        
        <div className="split-summary">
          <span>Total split:</span>
          <span className={Math.abs(totalSplit - parseFloat(formData.amount)) > 0.01 ? 'warning' : ''}>
            {formatCurrency(totalSplit)}
          </span>
        </div>
        
        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add Expense
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddExpense;