const { body, param } = require("express-validator");

const bookingStatusValidation = [
  param("id")
    .isMongoId().withMessage("Invalid booking ID"),
];

const rejectBookingValidation = [
  param("id")
    .isMongoId().withMessage("Invalid booking ID"),

  body("rejectionReason")
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage("Rejection reason cannot exceed 500 characters"),
];

module.exports = { bookingStatusValidation, rejectBookingValidation };
