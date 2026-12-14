const validateRequiredFields = (fields) => (request, response, next) => {
  const missing = fields.filter((field) => {
    const value = request.body && request.body[field];
    return value === undefined || value === null || String(value).trim() === '';
  });

  if (missing.length > 0) {
    return response.status(400).json({
      success: false,
      message: `Missing required fields: ${missing.join(', ')}`,
      fields: missing,
    });
  }

  return next();
};

const validateEmail = (field = 'email') => (request, response, next) => {
  const value = request.body && request.body[field];
  if (value !== undefined && value !== null && value !== '') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(String(value).trim())) {
      return response.status(400).json({
        success: false,
        message: `Invalid ${field} address`,
      });
    }
  }
  return next();
};

module.exports = validateRequiredFields;
module.exports.validateRequiredFields = validateRequiredFields;
module.exports.validateEmail = validateEmail;