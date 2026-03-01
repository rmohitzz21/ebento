const ApiError = require("../utils/apiError");
const logger = require("../utils/logger");

/**
 * Centralized error handling middleware.
 * All errors thrown in the app bubble up here.
 */
const errorHandler = (err, req, res, next) => {
  let error = err;

  // Wrap non-ApiError errors into ApiError for uniform response
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    error = new ApiError(statusCode, message);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    error = ApiError.conflict(`${field} already exists`);
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    error = ApiError.badRequest("Validation failed", messages);
  }

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    error = ApiError.badRequest(`Invalid value for field: ${err.path}`);
  }

  // Log non-operational (unexpected) errors
  if (!error.isOperational) {
    logger.error(`[Unexpected Error] ${err.stack}`);
  } else if (process.env.NODE_ENV === "development") {
    logger.debug(`[ApiError ${error.statusCode}] ${error.message}`);
  }

  const response = {
    success: false,
    message: error.message,
  };

  if (error.errors && error.errors.length > 0) {
    response.errors = error.errors;
  }

  // Expose stack in development only
  if (process.env.NODE_ENV === "development") {
    response.stack = err.stack;
  }

  return res.status(error.statusCode).json(response);
};

/**
 * 404 handler — placed before errorHandler in app.js
 */
const notFoundHandler = (req, res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

module.exports = { errorHandler, notFoundHandler };
