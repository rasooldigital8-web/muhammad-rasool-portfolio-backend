const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: 150,
    },
    type: {
      type: String,
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 5000,
    },
    detail: {
      type: String,
      trim: true,
      maxlength: 300,
    },
    image: {
      type: String,
      trim: true,
    },
    videoUrl: {
      type: String,
      trim: true,
    },
    accent: {
      type: String,
      trim: true,
      default: 'purple',
    },
    status: {
      type: String,
      enum: ['Published', 'Draft'],
      default: 'Draft',
    },
    link: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.Project || mongoose.model('Project', projectSchema);