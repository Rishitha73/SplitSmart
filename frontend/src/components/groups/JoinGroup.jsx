import React, { useState } from 'react';
import { useGroups } from '../../contexts/GroupContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';
import './Groups.css';

const JoinGroup = ({ isOpen, onClose }) => {
  const [groupCode, setGroupCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { joinGroup } = useGroups();
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!groupCode.trim()) {
      setError('Please enter a group code');
      return;
    }

    setLoading(true);
    const result = await joinGroup(groupCode.toUpperCase(), user.id);
    setLoading(false);
    
    if (result) {
      onClose();
      setGroupCode('');
      setError('');
    } else {
      setError('Invalid group code');
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title="Join Group via Code"
      size="small"
    >
      <form onSubmit={handleSubmit} className="group-form">
        <div className="join-icon">🔑</div>
        <p className="join-instruction">
          Enter the group code provided by your friend to join their group
        </p>
        
        <Input
          label="Group Code"
          type="text"
          value={groupCode}
          onChange={(e) => {
            setGroupCode(e.target.value.toUpperCase());
            setError('');
          }}
          error={error}
          placeholder="e.g., F3FB19B0"
          icon="📋"
          required
        />
        
        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Join Group
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default JoinGroup;