const Project = require('../models/Project');

exports.getProjects = async (request, response, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return response.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    return next(error);
  }
};

exports.getProject = async (request, response, next) => {
  try {
    const project = await Project.findById(request.params.id);
    if (!project) return response.status(404).json({ success: false, message: 'Project not found' });
    return response.status(200).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
};

exports.createProject = async (request, response, next) => {
  try {
    if (!request.body.name) {
      return response.status(400).json({ success: false, message: 'Project name is required' });
    }
    const project = await Project.create(request.body);
    return response.status(201).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
};

exports.updateProject = async (request, response, next) => {
  try {
    const project = await Project.findByIdAndUpdate(request.params.id, request.body, {
      new: true,
      runValidators: true,
    });
    if (!project) return response.status(404).json({ success: false, message: 'Project not found' });
    return response.status(200).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
};

exports.deleteProject = async (request, response, next) => {
  try {
    const project = await Project.findByIdAndDelete(request.params.id);
    if (!project) return response.status(404).json({ success: false, message: 'Project not found' });
    return response.status(200).json({ success: true, message: 'Project deleted' });
  } catch (error) {
    return next(error);
  }
};