const mongoose = require('mongoose');
const crypto = require('crypto');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'admin',
    },
  },
  { timestamps: true },
);

userSchema.pre('save', function hashPassword() {
  if (!this.isModified('password')) return;
  this.password = crypto
    .createHash('sha256')
    .update(this.password)
    .digest('hex');
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  const candidateHash = crypto
    .createHash('sha256')
    .update(candidatePassword)
    .digest('hex');
  return candidateHash === this.password;
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);