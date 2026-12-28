const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      default: 'Muhammad Rasool',
      maxlength: 100,
    },
    title: {
      type: String,
      trim: true,
      default: 'Full-Stack Developer',
      maxlength: 150,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: 'rasooljani@example.com',
    },
    whatsapp: {
      type: String,
      trim: true,
      default: 'https://wa.me/923430084160',
    },
    linkedin: {
      type: String,
      trim: true,
      default: '',
    },
    github: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.Setting || mongoose.model('Setting', settingSchema);