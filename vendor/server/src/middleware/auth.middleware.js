const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const ApiError = require("../utils/apiError");
const asyncHandler = require("../utils/asyncHandler");

/**
 * Verifies JWT from Authorization header.
 * Attaches the authenticated user to req.user.
 */
const authMiddleware = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw ApiError.unauthorized("Authentication token is missing or malformed");
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw ApiError.unauthorized("Token has expired. Please log in again");
    }
    throw ApiError.unauthorized("Invalid token. Please log in again");
  }

  const user = await User.findById(decoded.id).select("-password");
  if (!user) {
    throw ApiError.unauthorized("User associated with this token no longer exists");
  }

  if (user.status === "suspended") {
    throw ApiError.forbidden("Your account has been suspended. Contact support");
  }

  req.user = user;
  next();
});

module.exports = authMiddleware;
