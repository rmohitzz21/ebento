const router = require("express").Router();
const serviceController = require("../controllers/service.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { vendorOnlyMiddleware } = require("../middleware/vendor.middleware");
const validate = require("../middleware/validate.middleware");
const {
  createServiceValidation,
  updateServiceValidation,
} = require("../validations/service.validation");
const { param } = require("express-validator");

// All service routes require approved vendor
router.use(authMiddleware, vendorOnlyMiddleware);

const idValidation = [
  param("id").isMongoId().withMessage("Invalid service ID"),
];

// POST   /services
router.post("/", createServiceValidation, validate, serviceController.create);

// GET    /services
router.get("/", serviceController.getAll);

// GET    /services/:id
router.get("/:id", idValidation, validate, serviceController.getOne);

// PUT    /services/:id
router.put("/:id", idValidation, updateServiceValidation, validate, serviceController.update);

// DELETE /services/:id
router.delete("/:id", idValidation, validate, serviceController.remove);

// PATCH  /services/toggle/:id
router.patch("/toggle/:id", idValidation, validate, serviceController.toggleStatus);

module.exports = router;
