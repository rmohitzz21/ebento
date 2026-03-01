const { validationResult } = require("express-validator");
const ApiError = require("../utils/apiError");

/**
 * Runs after express-validator chains.
 * Collects all errors and throws a single 400 response if any exist.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((e) => ({
      field: e.path,
      message: e.msg,
    }));
    throw ApiError.badRequest("Validation failed", messages);
  }
  next();
};

module.exports = validate;
