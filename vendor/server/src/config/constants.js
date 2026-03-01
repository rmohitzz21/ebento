module.exports = {
  // Vendor account statuses
  VENDOR_STATUS: {
    PENDING: "pending",
    APPROVED: "approved",
    SUSPENDED: "suspended",
  },

  // Service statuses
  SERVICE_STATUS: {
    ACTIVE: "active",
    INACTIVE: "inactive",
  },

  // Booking lifecycle statuses
  BOOKING_STATUS: {
    PENDING: "pending",
    APPROVED: "approved",
    REJECTED: "rejected",
    COMPLETED: "completed",
  },

  // Payment statuses
  PAYMENT_STATUS: {
    PENDING: "pending",
    PAID: "paid",
    REFUNDED: "refunded",
  },

  // Transaction statuses
  TRANSACTION_STATUS: {
    PENDING: "pending",
    PAID: "paid",
  },

  // Withdraw statuses
  WITHDRAW_STATUS: {
    PENDING: "pending",
    APPROVED: "approved",
    REJECTED: "rejected",
  },

  // Roles
  ROLES: {
    VENDOR: "vendor",
    ADMIN: "admin",
    USER: "user",
  },

  // Pagination defaults
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
  },

  // Platform commission (15% default, overridden by env)
  get COMMISSION_RATE() {
    return parseFloat(process.env.COMMISSION_RATE) || 0.15;
  },
};
