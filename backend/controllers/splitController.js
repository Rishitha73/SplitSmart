const Expense = require('../models/Expense');
const Group = require('../models/Group');
const User = require('../models/User');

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

    // Create settlements using greedy algorithm
    const debtors = [];
    const creditors = [];

    // Separate debtors and creditors
    Object.entries(balances).forEach(([userId, balance]) => {
      if (balance < -0.01) { // Small threshold for floating point
        debtors.push({ userId, amount: Math.abs(balance) });
      } else if (balance > 0.01) {
        creditors.push({ userId, amount: balance });
      }
    });

    // Sort: largest debt/credit first
    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const settlements = [];
    let debtorIndex = 0;
    let creditorIndex = 0;

    // Greedy matching
    while (debtorIndex < debtors.length && creditorIndex < creditors.length) {
      const debtor = debtors[debtorIndex];
      const creditor = creditors[creditorIndex];

      const transferAmount = Math.min(debtor.amount, creditor.amount);

      settlements.push({
        from: debtor.userId,
        to: creditor.userId,
        amount: Math.round(transferAmount * 100) / 100 // Round to 2 decimals
      });

      debtor.amount -= transferAmount;
      creditor.amount -= transferAmount;

      if (debtor.amount <= 0.01) debtorIndex++;
      if (creditor.amount <= 0.01) creditorIndex++;
    }

    // Populate user names for settlements
    const userIds = [...new Set(settlements.flatMap(s => [s.from, s.to]))];
    const users = await User.find({ _id: { $in: userIds } }).select('username');
    
    const userMap = {};
    users.forEach(user => {
      userMap[user._id.toString()] = user.username;
    });

    const settlementsWithNames = settlements.map(settlement => ({
      from: {
        id: settlement.from,
        name: userMap[settlement.from] || 'Unknown'
      },
      to: {
        id: settlement.to,
        name: userMap[settlement.to] || 'Unknown'
      },
      amount: settlement.amount
    }));

    res.json({
      success: true,
      data: {
        balances,
        settlements: settlementsWithNames
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

