const { body } = require("express-validator");

const createServiceValidation = [
  body("title")
    .trim()
    .notEmpty().withMessage("Service title is required")
    .isLength({ max: 200 }).withMessage("Title cannot exceed 200 characters"),

  body("category")
    .trim()
    .notEmpty().withMessage("Category is required"),

  body("description")
    .trim()
    .notEmpty().withMessage("Description is required")
    .isLength({ min: 20, max: 2000 })
    .withMessage("Description must be between 20 and 2000 characters"),

  body("price")
    .notEmpty().withMessage("Price is required")
    .isFloat({ min: 0 }).withMessage("Price must be a positive number"),

  body("location")
    .trim()
    .notEmpty().withMessage("Location is required"),

  body("images")
    .optional()
    .isArray({ max: 10 }).withMessage("You can upload at most 10 images")
    .custom((arr) => arr.every((img) => typeof img === "string"))
    .withMessage("Each image must be a URL string"),
];

const updateServiceValidation = [
  body("title")
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage("Title cannot exceed 200 characters"),

  body("category")
    .optional()
    .trim()
    .notEmpty().withMessage("Category cannot be empty"),

  body("description")
    .optional()
    .trim()
    .isLength({ min: 20, max: 2000 })
    .withMessage("Description must be between 20 and 2000 characters"),

  body("price")
    .optional()
    .isFloat({ min: 0 }).withMessage("Price must be a positive number"),

  body("location")
    .optional()
    .trim()
    .notEmpty().withMessage("Location cannot be empty"),

  body("images")
    .optional()
    .isArray({ max: 10 }).withMessage("You can upload at most 10 images"),
];

module.exports = { createServiceValidation, updateServiceValidation };
