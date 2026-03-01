const ApiError = require("../utils/apiError");
const { ROLES, VENDOR_STATUS } = require("../config/constants");

/**
 * Ensures the authenticated user is a vendor.
 * Must be used AFTER authMiddleware.
 */
const vendorOnlyMiddleware = (req, res, next) => {
  if (!req.user) {
    throw ApiError.unauthorized("Authentication required");
  }

  if (req.user.role !== ROLES.VENDOR) {
    throw ApiError.forbidden("This route is restricted to vendors only");
  }

  if (req.user.status !== VENDOR_STATUS.APPROVED) {
    throw ApiError.forbidden(
      `Your vendor account is ${req.user.status}. ` +
        (req.user.status === VENDOR_STATUS.PENDING
          ? "Please wait for admin approval."
          : "Contact support for assistance.")
    );
  }

  next();
};

/**
 * Role-based access control factory.
 * Usage: authorize("admin"), authorize("vendor", "admin")
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw ApiError.forbidden(
        `Access restricted to: ${roles.join(", ")}`
      );
    }
    next();
  };
};

module.exports = { vendorOnlyMiddleware, authorize };
