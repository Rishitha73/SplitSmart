export const calculateEqualSplit = (amount, numberOfPeople) => {
  if (numberOfPeople === 0) return 0;
  return amount / numberOfPeople;
};

export const calculatePercentageSplit = (amount, percentages) => {
  return Object.entries(percentages).reduce((acc, [userId, percentage]) => {
    acc[userId] = (amount * percentage) / 100;
    return acc;
  }, {});
};

export const calculateCustomSplit = (amounts) => {
  return Object.values(amounts).reduce((sum, val) => sum + val, 0);
};

export const validateSplitTotal = (splits, totalAmount) => {
  const splitTotal = Object.values(splits).reduce((sum, val) => sum + val, 0);
  return Math.abs(splitTotal - totalAmount) < 0.01;
};

export const simplifyDebts = (balances) => {
  const debts = [];
  const creditors = [];
  const debtors = [];

  Object.entries(balances).forEach(([userId, balance]) => {
    if (balance > 0.01) {
      creditors.push({ userId, amount: balance });
    } else if (balance < -0.01) {
      debtors.push({ userId, amount: -balance });
    }
  });

  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    
    const amount = Math.min(debtor.amount, creditor.amount);
    
    if (amount > 0.01) {
      debts.push({
        from: debtor.userId,
        to: creditor.userId,
        amount: Math.round(amount * 100) / 100
      });
    }
    
    debtor.amount -= amount;
    creditor.amount -= amount;
    
    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return debts;
};