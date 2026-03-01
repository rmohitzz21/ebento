const router = require("express").Router();
const bookingController = require("../controllers/booking.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { vendorOnlyMiddleware } = require("../middleware/vendor.middleware");
const validate = require("../middleware/validate.middleware");
const {
  bookingStatusValidation,
  rejectBookingValidation,
} = require("../validations/booking.validation");

// All booking routes require approved vendor
router.use(authMiddleware, vendorOnlyMiddleware);

// GET  /bookings
router.get("/", bookingController.getAll);

// GET  /bookings/:id
router.get("/:id", bookingStatusValidation, validate, bookingController.getOne);

// PATCH /bookings/approve/:id
router.patch("/approve/:id", bookingStatusValidation, validate, bookingController.approve);

// PATCH /bookings/reject/:id
router.patch("/reject/:id", rejectBookingValidation, validate, bookingController.reject);

// PATCH /bookings/complete/:id
router.patch("/complete/:id", bookingStatusValidation, validate, bookingController.complete);

module.exports = router;
