const router = require("express").Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const { registerValidation, loginValidation } = require("../validations/auth.validation");

// POST /auth/register
router.post(
  "/register",
  registerValidation,
  validate,
  authController.register
);

// POST /auth/login
router.post(
  "/login",
  loginValidation,
  validate,
  authController.login
);

// GET /auth/me  — requires valid JWT (any status vendor can see their own profile)
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;
