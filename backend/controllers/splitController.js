const Expense = require('../models/Expense');
const Group = require('../models/Group');

// @desc    Get splits for a group
// @route   GET /api/groups/:groupId/splits
// @access  Private
exports.getSplits = async (req, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found'
      });
    }

    // Check if user is member
    if (!group.members.includes(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: 'Not a member of this group'
      });
    }

    const expenses = await Expense.find({ group: groupId });

    // Calculate balances
    const balances = {};

    // Initialize all members to 0
    group.members.forEach(memberId => {
      balances[memberId.toString()] = 0;
    });

    // Calculate for each expense
    expenses.forEach(expense => {
      const share = expense.amount / expense.participants.length;
      
      // Person who paid gets the full amount
      balances[expense.paidBy.toString()] += expense.amount;
      
      // Each participant owes their share
      expense.participants.forEach(participantId => {
        balances[participantId.toString()] -= share;
      });
    });

    res.json({
      success: true,
      data: {
        balances
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
