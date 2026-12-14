const sendResponse = (
  response,
  statusCode = 200,
  data = null,
  message = null,
) => {
  const payload = { success: statusCode >= 200 && statusCode < 400 };

  if (message) payload.message = message;
  if (data !== null) payload.data = data;

  return response.status(statusCode).json(payload);
};

const sendSuccess = (response, statusCode = 200, data = null, message = null) =>
  sendResponse(response, statusCode, data, message);

const sendError = (response, statusCode = 500, message = 'Internal server error') =>
  response.status(statusCode).json({
    success: false,
    message,
  });

module.exports = sendResponse;
module.exports.sendResponse = sendResponse;
module.exports.sendSuccess = sendSuccess;
module.exports.sendError = sendError;