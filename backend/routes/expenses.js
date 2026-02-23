const express = require('express');
const router = express.Router();
const { addExpense, getExpenses } = require('../controllers/expenseController');
const { protect } = require('../middleware/auth');

router.post('/:groupId/expenses', protect, addExpense);
router.get('/:groupId/expenses', protect, getExpenses);

module.exports = router;
