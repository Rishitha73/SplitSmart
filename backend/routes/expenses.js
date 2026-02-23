const express = require('express');
const router = express.Router();
const {
  createExpense,
  getGroupExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getBalance
} = require('../controllers/expenseController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createExpense);
router.get('/group/:groupId', protect, getGroupExpenses);
router.get('/balance/:groupId', protect, getBalance);
router.get('/:id', protect, getExpense);
router.put('/:id', protect, updateExpense);
router.delete('/:id', protect, deleteExpense);

module.exports = router;
