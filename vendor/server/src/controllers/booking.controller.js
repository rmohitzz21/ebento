const bookingService = require("../services/booking.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const getAll = asyncHandler(async (req, res) => {
  const result = await bookingService.getVendorBookings(req.user._id, req.query);
  return new ApiResponse(200, "Bookings fetched", result).send(res);
});

const getOne = asyncHandler(async (req, res) => {
  const booking = await bookingService.getBookingById(req.user._id, req.params.id);
  return new ApiResponse(200, "Booking fetched", { booking }).send(res);
});

const approve = asyncHandler(async (req, res) => {
  const booking = await bookingService.approveBooking(req.user._id, req.params.id);
  return new ApiResponse(200, "Booking approved successfully", { booking }).send(res);
});

const reject = asyncHandler(async (req, res) => {
  const booking = await bookingService.rejectBooking(
    req.user._id,
    req.params.id,
    req.body.rejectionReason
  );
  return new ApiResponse(200, "Booking rejected", { booking }).send(res);
});

const complete = asyncHandler(async (req, res) => {
  const booking = await bookingService.completeBooking(req.user._id, req.params.id);
  return new ApiResponse(200, "Booking marked as completed", { booking }).send(res);
});

module.exports = { getAll, getOne, approve, reject, complete };
