const Inquiry = require('../models/Inquiry');
const { notifyNewInquiry } = require('../services/notificationService');

const notFound = (response, message = 'Inquiry not found') =>
  response.status(404).json({ success: false, message });

exports.createInquiry = async (request, response, next) => {
  try {
    const { name, email, project, message } = request.body;

    if (!name || !email || !message) {
      return response.status(400).json({
        success: false,
        message: 'Name, email and message are required',
      });
    }

    const inquiry = await Inquiry.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      project: String(project || 'General inquiry').trim(),
      message: String(message).trim(),
    });

    await notifyNewInquiry(inquiry);

    return response.status(201).json({ success: true, data: inquiry });
  } catch (error) {
    return next(error);
  }
};

exports.getInquiries = async (request, response, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return response.status(200).json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    return next(error);
  }
};

exports.getInquiry = async (request, response, next) => {
  try {
    const inquiry = await Inquiry.findById(request.params.id);
    if (!inquiry) return notFound(response);
    return response.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    return next(error);
  }
};

exports.updateInquiryStatus = async (request, response, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      request.params.id,
      { status: request.body.status },
      { new: true, runValidators: true },
    );
    if (!inquiry) return notFound(response);
    return response.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    return next(error);
  }
};

exports.deleteInquiry = async (request, response, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(request.params.id);
    if (!inquiry) return notFound(response);
    return response.status(200).json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    return next(error);
  }
};