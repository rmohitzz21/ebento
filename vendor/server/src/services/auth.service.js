const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const ApiError = require("../utils/apiError");
const { ROLES } = require("../config/constants");

/**
 * Generate a signed JWT for a given user ID and role.
 */
const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
};

/**
 * Register a new vendor account.
 * Returns the created user (without password) and a signed JWT.
 */
const registerVendor = async (payload) => {
  const { name, email, password, phone, businessName } = payload;

  // Prevent duplicate email at service level (DB index is the final guard)
  const existing = await User.findOne({ email });
  if (existing) {
    throw ApiError.conflict("An account with this email already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    businessName,
    role: ROLES.VENDOR,
  });

  const token = generateToken(user._id, user.role);

  // Return plain object; password is excluded via schema transform
  return { user, token };
};

/**
 * Authenticate vendor credentials and issue JWT.
 */
const loginVendor = async ({ email, password }) => {
  // Explicitly select password field (it's select: false in schema)
  const user = await User.findOne({ email, role: ROLES.VENDOR }).select("+password");

  if (!user) {
    // Generic message to avoid user enumeration
    throw ApiError.unauthorized("Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  if (user.status === "suspended") {
    throw ApiError.forbidden("Your account has been suspended. Contact support");
  }

  const token = generateToken(user._id, user.role);

  // Strip password from returned object
  user.password = undefined;

  return { user, token };
};

/**
 * Return the authenticated vendor's profile.
 */
const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw ApiError.notFound("Vendor not found");
  return user;
};

module.exports = { registerVendor, loginVendor, getProfile, generateToken };
