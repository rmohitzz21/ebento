/**
 * Wraps an async route handler to forward errors to the Express error middleware.
 * Eliminates repetitive try-catch blocks in controllers.
 *
 * @param {Function} fn - async Express route handler
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
