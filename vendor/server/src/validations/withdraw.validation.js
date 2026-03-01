const { body } = require("express-validator");

const withdrawRequestValidation = [
  body("amount")
    .notEmpty().withMessage("Withdrawal amount is required")
    .isFloat({ min: 1 }).withMessage("Minimum withdrawal amount is 1"),
];

const sendMessageValidation = [
  body("receiverId")
    .notEmpty().withMessage("Receiver ID is required")
    .isMongoId().withMessage("Invalid receiver ID"),

  body("message")
    .trim()
    .notEmpty().withMessage("Message content is required")
    .isLength({ max: 2000 }).withMessage("Message cannot exceed 2000 characters"),
];

module.exports = { withdrawRequestValidation, sendMessageValidation };
