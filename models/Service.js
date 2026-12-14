const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    number: {
      type: String,
      trim: true,
      maxlength: 10,
    },
    icon: {
      type: String,
      trim: true,
      maxlength: 20,
    },
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
      maxlength: 150,
    },
    text: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.Service || mongoose.model('Service', serviceSchema);