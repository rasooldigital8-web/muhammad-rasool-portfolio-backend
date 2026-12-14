const Testimonial = require('../models/Testimonial');

exports.getTestimonials = async (request, response, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    return response.status(200).json({
      success: true,
      count: testimonials.length,
      data: testimonials,
    });
  } catch (error) {
    return next(error);
  }
};

exports.getTestimonial = async (request, response, next) => {
  try {
    const testimonial = await Testimonial.findById(request.params.id);
    if (!testimonial) {
      return response.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    return response.status(200).json({ success: true, data: testimonial });
  } catch (error) {
    return next(error);
  }
};

exports.createTestimonial = async (request, response, next) => {
  try {
    if (!request.body.name || !request.body.quote) {
      return response.status(400).json({
        success: false,
        message: 'Name and quote are required',
      });
    }
    const testimonial = await Testimonial.create(request.body);
    return response.status(201).json({ success: true, data: testimonial });
  } catch (error) {
    return next(error);
  }
};

exports.updateTestimonial = async (request, response, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      request.params.id,
      request.body,
      { new: true, runValidators: true },
    );
    if (!testimonial) {
      return response.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    return response.status(200).json({ success: true, data: testimonial });
  } catch (error) {
    return next(error);
  }
};

exports.deleteTestimonial = async (request, response, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(request.params.id);
    if (!testimonial) {
      return response.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    return response.status(200).json({ success: true, message: 'Testimonial deleted' });
  } catch (error) {
    return next(error);
  }
};