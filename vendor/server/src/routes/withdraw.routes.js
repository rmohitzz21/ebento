const router = require("express").Router();
const withdrawController = require("../controllers/withdraw.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { vendorOnlyMiddleware } = require("../middleware/vendor.middleware");
const validate = require("../middleware/validate.middleware");
const { withdrawRequestValidation } = require("../validations/withdraw.validation");

// All withdraw routes require approved vendor
router.use(authMiddleware, vendorOnlyMiddleware);

// POST /withdraw
router.post(
  "/",
  withdrawRequestValidation,
  validate,
  withdrawController.requestWithdraw
);

// GET  /withdraw
router.get("/", withdrawController.getHistory);

module.exports = router;
