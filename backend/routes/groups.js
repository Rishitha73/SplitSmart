const express = require('express');
const router = express.Router();
const {
  createGroup,
  getGroups,
  getGroup,
  updateGroup,
  deleteGroup,
  addMember
} = require('../controllers/groupController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createGroup);
router.get('/', protect, getGroups);
router.get('/:id', protect, getGroup);
router.put('/:id', protect, updateGroup);
router.delete('/:id', protect, deleteGroup);
router.post('/:id/members', protect, addMember);

module.exports = router;
