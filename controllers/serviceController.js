const Service = require('../models/Service');

exports.getServices = async (request, response, next) => {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 });
    return response.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) {
    return next(error);
  }
};

exports.getService = async (request, response, next) => {
  try {
    const service = await Service.findById(request.params.id);
    if (!service) return response.status(404).json({ success: false, message: 'Service not found' });
    return response.status(200).json({ success: true, data: service });
  } catch (error) {
    return next(error);
  }
};

exports.createService = async (request, response, next) => {
  try {
    if (!request.body.title) {
      return response.status(400).json({ success: false, message: 'Service title is required' });
    }
    const service = await Service.create(request.body);
    return response.status(201).json({ success: true, data: service });
  } catch (error) {
    return next(error);
  }
};

exports.updateService = async (request, response, next) => {
  try {
    const service = await Service.findByIdAndUpdate(request.params.id, request.body, {
      new: true,
      runValidators: true,
    });
    if (!service) return response.status(404).json({ success: false, message: 'Service not found' });
    return response.status(200).json({ success: true, data: service });
  } catch (error) {
    return next(error);
  }
};

exports.deleteService = async (request, response, next) => {
  try {
    const service = await Service.findByIdAndDelete(request.params.id);
    if (!service) return response.status(404).json({ success: false, message: 'Service not found' });
    return response.status(200).json({ success: true, message: 'Service deleted' });
  } catch (error) {
    return next(error);
  }
};