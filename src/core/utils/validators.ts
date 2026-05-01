export const isValidEmail = (value: string): boolean => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value.trim());
};

export const isValidPassword = (value: string): boolean => {
  return value.trim().length >= 6;
};
