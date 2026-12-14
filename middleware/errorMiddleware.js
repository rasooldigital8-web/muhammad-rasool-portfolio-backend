exports.notFound = (request, response) => {
  response.status(404).json({
    success: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
};

exports.errorHandler = (error, request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || 'Internal server error';

  if (error.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(', ');
  }

  if (error.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(error.keyValue || {})[0] || 'field';
    message = `A record with this ${duplicateField} already exists`;
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(error.stack || error);
  }

  return response.status(statusCode).json({
    success: false,
    message,
  });
};