export const validateName = (name) => {
  if (!name.trim()) return "Name required hai";
  if (name.trim().length < 2) return "Name 2+ characters ka hona chahiye";
  return ""; 
};

export const validateEmail = (email) => {
  if (!email.trim()) return "Email required hai";
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return "Valid email dalo (abc@xyz.com)";
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password required hai";
  if (password.length < 8) return "Password 8+ characters ka hona chahiye";
  return "";
};

export const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8)            score++;
  if (/[A-Z]/.test(password))          score++; 
  if (/[0-9]/.test(password))          score++; 
  if (/[^A-Za-z0-9]/.test(password))  score++; 
  return score; 
};