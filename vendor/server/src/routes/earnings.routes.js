const router = require("express").Router();
const earningsController = require("../controllers/earnings.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { vendorOnlyMiddleware } = require("../middleware/vendor.middleware");

// All earnings routes require approved vendor
router.use(authMiddleware, vendorOnlyMiddleware);

// GET /earnings/summary
router.get("/summary", earningsController.getSummary);

// GET /earnings/transactions
router.get("/transactions", earningsController.getTransactions);

module.exports = router;
