const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    role: {
      type: String,
      trim: true,
      maxlength: 150,
      default: '',
    },
    quote: {
      type: String,
      required: [true, 'Quote is required'],
      trim: true,
      maxlength: 2000,
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.Testimonial ||
  mongoose.model('Testimonial', testimonialSchema);