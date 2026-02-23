const Expense = require('../models/Expense');
const Group = require('../models/Group');

// @desc    Add expense
// @route   POST /api/groups/:groupId/expenses
// @access  Private
exports.addExpense = async (req, res) => {
  try {
    const { description, amount, participants } = req.body;
    const { groupId } = req.params;

    // Validate amount
    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0'
      });
    }

    // Check if group exists
    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found'
      });
    }

    // Check if user is member of group
    if (!group.members.includes(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: 'Not a member of this group'
      });
    }

    // Handle participants
    let expenseParticipants;
    if (participants === 'all') {
      expenseParticipants = group.members;
    } else {
      expenseParticipants = participants;
    }

    const expense = await Expense.create({
      group: groupId,
      description,
      amount,
      paidBy: req.user.id,
      participants: expenseParticipants
    });

    res.status(201).json({
      success: true,
      data: expense
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get expenses for a group
// @route   GET /api/groups/:groupId/expenses
// @access  Private
exports.getExpenses = async (req, res) => {
  try {
    const { groupId } = req.params;

    const expenses = await Expense.find({ group: groupId })
      .populate('paidBy', 'username')
      .populate('participants', 'username')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: expenses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
