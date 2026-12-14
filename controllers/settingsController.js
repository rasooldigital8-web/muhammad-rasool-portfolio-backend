const Setting = require('../models/Setting');

exports.getSettings = async (request, response, next) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) settings = await Setting.create({});
    return response.status(200).json({ success: true, data: settings });
  } catch (error) {
    return next(error);
  }
};

exports.updateSettings = async (request, response, next) => {
  try {
    const settings = await Setting.findOneAndUpdate({}, request.body, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });
    return response.status(200).json({ success: true, data: settings });
  } catch (error) {
    return next(error);
  }
};