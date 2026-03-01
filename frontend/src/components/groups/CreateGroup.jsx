import React, { useState } from 'react';
import { useGroups } from '../../contexts/GroupContext';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import Modal from '../common/Modal';
import './Groups.css';

const CreateGroup = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { createGroup } = useGroups();
  const { user } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Group name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Group name must be at least 3 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      await createGroup({
        ...formData,
        createdBy: user.id
      });
      setLoading(false);
      onClose();
      setFormData({ name: '', description: '' });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      title="Create New Group"
      size="small"
    >
      <form onSubmit={handleSubmit} className="group-form">
        <Input
          label="Group Name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g., Thailand Trip"
          required
        />
        
        <Input
          label="Description (Optional)"
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="A short description..."
        />
        
        <div className="group-code-preview">
          <span className="preview-label">Group Code:</span>
          <span className="preview-code">XXXX-XXXX</span>
          <small>(Auto-generated)</small>
        </div>
        
        <div className="form-actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Create Group
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateGroup;