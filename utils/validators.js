const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

const validateRequiredFields = (body = {}, fields = []) => {
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === '';
  });

  return {
    isValid: missing.length === 0,
    missing,
  };
};

const normalizeEmail = (value) =>
  String(value || '').trim().toLowerCase();

module.exports = {
  isValidEmail,
  isNonEmptyString,
  validateRequiredFields,
  normalizeEmail,
};