export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateUsername = (username) => {
  return username.length >= 3 && username.length <= 20;
};

export const validateAmount = (amount) => {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0 && num <= 1000000;
};

export const validateGroupName = (name) => {
  return name.length >= 3 && name.length <= 50;
};

export const validateGroupCode = (code) => {
  const re = /^[A-Z0-9]{8}$/;
  return re.test(code);
};

export const validateExpenseDescription = (description) => {
  return description.length >= 1 && description.length <= 100;
};

export const validateDate = (date) => {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d) && d <= new Date();
};