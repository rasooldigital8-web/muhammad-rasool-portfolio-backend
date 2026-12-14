const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const sendAuthResponse = (response, statusCode, user) => {
  response.status(statusCode).json({
    success: true,
    token: generateToken({ id: user._id || user.id }),
    user: {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
};

exports.login = async (request, response, next) => {
  try {
    const email = String(request.body.email || '').trim().toLowerCase();
    const password = String(request.body.password || '');

    if (!email || !password) {
      return response.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return response.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    return sendAuthResponse(response, 200, user);
  } catch (error) {
    return next(error);
  }
};

exports.register = async (request, response, next) => {
  try {
    if (await User.countDocuments({}) > 0) {
      return response.status(403).json({
        success: false,
        message: 'Admin registration is disabled',
      });
    }

    const name = String(request.body.name || '').trim();
    const email = String(request.body.email || '').trim().toLowerCase();
    const password = String(request.body.password || '');

    if (!name || !email || !password) {
      return response.status(400).json({
        success: false,
        message: 'Name, email and password are required',
      });
    }

    if (password.length < 6) {
      return response.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
      });
    }

    if (await User.findOne({ email })) {
      return response.status(409).json({
        success: false,
        message: 'A user with this email already exists',
      });
    }

    const user = await User.create({ name, email, password, role: 'admin' });
    return sendAuthResponse(response, 201, user);
  } catch (error) {
    return next(error);
  }
};

exports.getProfile = async (request, response, next) => {
  try {
    const user = await User.findById(request.user.id).select('-password');
    if (!user) {
      return response.status(404).json({ success: false, message: 'User not found' });
    }

    return response.status(200).json({ success: true, data: user });
  } catch (error) {
    return next(error);
  }
};

exports.getMe = exports.getProfile;