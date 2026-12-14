const jwt = require('jsonwebtoken');

const getSecret = () =>
  process.env.JWT_SECRET || process.env.jwt_secret;

const generateToken = (payload, options = {}) => {
  const secret = getSecret();
  if (!secret) {
    throw new Error('JWT secret is missing');
  }

  const id =
    payload && typeof payload === 'object'
      ? payload.id || payload._id
      : payload;

  return jwt.sign(
    typeof payload === 'object' ? { ...payload, id: id || payload.id } : { id },
    secret,
    { expiresIn: options.expiresIn || '7d' },
  );
};

module.exports = generateToken;
module.exports.generateToken = generateToken;