import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGroups } from '../contexts/GroupContext';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import './SettingsPage.css';

const SettingsPage = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { getGroup } = useGroups();
  const { user } = useAuth();
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  
  const group = getGroup(groupId);
  const isCreator = group?.createdBy === user.id;

  if (!group) return null;

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Group Settings</h2>
        <p className="settings-subtitle">Manage your group preferences and members</p>
      </div>

      <div className="settings-section">
        <h3>Group Information</h3>
        <div className="settings-card">
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Group Name</span>
              <span className="setting-value">{group.name}</span>
            </div>
            <Button variant="text" size="small">Edit</Button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Description</span>
              <span className="setting-value">{group.description || 'No description'}</span>
            </div>
            <Button variant="text" size="small">Edit</Button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Group Code</span>
              <span className="setting-value code">{group.code}</span>
            </div>
            <Button variant="text" size="small">Copy</Button>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3>Members</h3>
        <div className="settings-card">
          {group.members?.map(memberId => (
            <div key={memberId} className="member-item">
              <div className="member-info">
                <span className="member-avatar">
                  {memberId === user.id ? '👤' : '👥'}
                </span>
                <span className="member-name">
                  {memberId === user.id ? 'You' : `User ${memberId.slice(0, 4)}`}
                  {memberId === group.createdBy && (
                    <span className="member-badge">Admin</span>
                  )}
                </span>
              </div>
              {isCreator && memberId !== user.id && (
                <Button variant="text" size="small" className="remove-btn">
                  Remove
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section danger-zone">
        <h3>Danger Zone</h3>
        <div className="settings-card danger">
          <div className="setting-item">
            <div className="setting-info">
              <span className="setting-label">Leave Group</span>
              <span className="setting-description">
                Remove yourself from this group. You can join again with the group code.
              </span>
            </div>
            <Button 
              variant="danger" 
              size="small"
              onClick={() => setShowLeaveModal(true)}
            >
              Leave
            </Button>
          </div>

          {isCreator && (
            <div className="setting-item">
              <div className="setting-info">
                <span className="setting-label">Delete Group</span>
                <span className="setting-description">
                  Permanently delete this group and all its expenses. This action cannot be undone.
                </span>
              </div>
              <Button 
                variant="danger" 
                size="small"
                onClick={() => setShowDeleteModal(true)}
              >
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>

      <Modal 
        isOpen={showLeaveModal} 
        onClose={() => setShowLeaveModal(false)}
        title="Leave Group"
        size="small"
      >
        <div className="confirm-modal">
          <p>Are you sure you want to leave "{group.name}"?</p>
          <p className="warning-text">You will no longer have access to this group's expenses.</p>
          <div className="confirm-actions">
            <Button variant="secondary" onClick={() => setShowLeaveModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={() => {
                // Handle leave group
                setShowLeaveModal(false);
                navigate('/dashboard');
              }}
            >
              Leave Group
            </Button>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)}
        title="Delete Group"
        size="small"
      >
        <div className="confirm-modal">
          <p>Are you sure you want to delete "{group.name}"?</p>
          <p className="warning-text">This action cannot be undone. All expenses and balances will be permanently deleted.</p>
          <div className="confirm-actions">
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="danger" 
              onClick={() => {
                // Handle delete group
                setShowDeleteModal(false);
                navigate('/dashboard');
              }}
            >
              Delete Permanently
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SettingsPage;