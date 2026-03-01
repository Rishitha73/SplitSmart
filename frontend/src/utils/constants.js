export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
];

export const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Food & Drink', icon: '🍔', color: '#FF6B6B' },
  { id: 'transport', name: 'Transport', icon: '🚗', color: '#4ECDC4' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#45B7D1' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#96CEB4' },
  { id: 'accommodation', name: 'Accommodation', icon: '🏠', color: '#FFE194' },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: '#B0A8B9' },
  { id: 'other', name: 'Other', icon: '📦', color: '#E6B89C' },
];

export const SPLIT_TYPES = [
  { id: 'equal', name: 'Split Equally', icon: '🔄' },
  { id: 'exact', name: 'Exact Amounts', icon: '✏️' },
  { id: 'percentage', name: 'By Percentage', icon: '%' },
  { id: 'shares', name: 'By Shares', icon: '📊' },
];

export const SETTLEMENT_METHODS = [
  { id: 'cash', name: 'Cash', icon: '💵' },
  { id: 'upi', name: 'UPI', icon: '📱' },
  { id: 'bank', name: 'Bank Transfer', icon: '🏦' },
  { id: 'paypal', name: 'PayPal', icon: '💳' },
  { id: 'other', name: 'Other', icon: '🤝' },
];

export const ERROR_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PASSWORD: 'Password must be at least 6 characters',
  PASSWORDS_MATCH: 'Passwords do not match',
  INVALID_AMOUNT: 'Please enter a valid amount',
  INVALID_GROUP_CODE: 'Invalid group code',
  GROUP_NOT_FOUND: 'Group not found',
  NETWORK_ERROR: 'Network error. Please try again.',
  UNAUTHORIZED: 'You are not authorized to perform this action',
};

export const APP_NAME = 'SplitSmart';
export const APP_VERSION = '1.0.0';