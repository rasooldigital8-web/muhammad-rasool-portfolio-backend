const jwt = require('jsonwebtoken');
const User = require('../models/User');

const getSecret = () => process.env.JWT_SECRET || process.env.jwt_secret;

exports.protect = async (request, response, next) => {
  try {
    let token;

    if (
      request.headers.authorization &&
      request.headers.authorization.startsWith('Bearer ')
    ) {
      token = request.headers.authorization.split(' ')[1];
    } else if (request.cookies && request.cookies.token) {
      token = request.cookies.token;
    }

    if (!token) {
      return response.status(401).json({
        success: false,
        message: 'Authentication required',
      });
    }

    const secret = getSecret();
    if (!secret) {
      return response.status(500).json({
        success: false,
        message: 'JWT secret is not configured',
      });
    }

    const decoded = jwt.verify(token, secret);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return response.status(401).json({
        success: false,
        message: 'User for this token no longer exists',
      });
    }

    request.user = user;
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return response.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token',
      });
    }
    return next(error);
  }
};

exports.authorize = (...roles) => (request, response, next) => {
  if (!request.user || !roles.includes(request.user.role)) {
    return response.status(403).json({
      success: false,
      message: 'You do not have permission to perform this action',
    });
  }
  return next();
};

exports.requireAuth = exports.protect;