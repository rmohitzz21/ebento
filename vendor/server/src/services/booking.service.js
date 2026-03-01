const Booking = require("../models/booking.model");
const Transaction = require("../models/transaction.model");
const ApiError = require("../utils/apiError");
const { BOOKING_STATUS, TRANSACTION_STATUS } = require("../config/constants");
const { parsePagination, buildPaginationMeta } = require("../utils/pagination");
const earningsService = require("./earnings.service");

/**
 * List all bookings for vendor's services, with optional filters.
 */
const getVendorBookings = async (vendorId, query) => {
  const { page, limit, skip } = parsePagination(query);
  const filter = { vendorId };

  if (query.status && Object.values(BOOKING_STATUS).includes(query.status)) {
    filter.bookingStatus = query.status;
  }

  if (query.serviceId) {
    filter.serviceId = query.serviceId;
  }

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate("serviceId", "title category price")
      .populate("userId", "name email phone")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Booking.countDocuments(filter),
  ]);

  return { bookings, pagination: buildPaginationMeta(total, page, limit) };
};

/**
 * Get a single booking that belongs to this vendor.
 */
const getBookingById = async (vendorId, bookingId) => {
  const booking = await Booking.findOne({ _id: bookingId, vendorId })
    .populate("serviceId", "title category price")
    .populate("userId", "name email phone");

  if (!booking) throw ApiError.notFound("Booking not found");
  return booking;
};

/**
 * Approve a pending booking.
 */
const approveBooking = async (vendorId, bookingId) => {
  const booking = await Booking.findOne({ _id: bookingId, vendorId });
  if (!booking) throw ApiError.notFound("Booking not found");

  if (booking.bookingStatus !== BOOKING_STATUS.PENDING) {
    throw ApiError.badRequest(
      `Cannot approve a booking that is already ${booking.bookingStatus}`
    );
  }

  booking.bookingStatus = BOOKING_STATUS.APPROVED;
  booking.statusHistory.push({ status: BOOKING_STATUS.APPROVED });
  await booking.save();

  return booking;
};

/**
 * Reject a pending or approved booking.
 */
const rejectBooking = async (vendorId, bookingId, rejectionReason) => {
  const booking = await Booking.findOne({ _id: bookingId, vendorId });
  if (!booking) throw ApiError.notFound("Booking not found");

  if (booking.bookingStatus === BOOKING_STATUS.COMPLETED) {
    throw ApiError.badRequest("Cannot reject a completed booking");
  }

  if (booking.bookingStatus === BOOKING_STATUS.REJECTED) {
    throw ApiError.badRequest("Booking is already rejected");
  }

  booking.bookingStatus = BOOKING_STATUS.REJECTED;
  booking.rejectionReason = rejectionReason || "";
  booking.statusHistory.push({
    status: BOOKING_STATUS.REJECTED,
    note: rejectionReason,
  });
  await booking.save();

  return booking;
};

/**
 * Mark an approved booking as completed and create an earnings transaction.
 */
const completeBooking = async (vendorId, bookingId) => {
  const booking = await Booking.findOne({ _id: bookingId, vendorId });
  if (!booking) throw ApiError.notFound("Booking not found");

  if (booking.bookingStatus !== BOOKING_STATUS.APPROVED) {
    throw ApiError.badRequest(
      `Only approved bookings can be marked as completed. Current status: ${booking.bookingStatus}`
    );
  }

  booking.bookingStatus = BOOKING_STATUS.COMPLETED;
  booking.statusHistory.push({ status: BOOKING_STATUS.COMPLETED });
  await booking.save();

  // Create earnings transaction (idempotent — unique index on bookingId)
  const existing = await Transaction.findOne({ bookingId });
  if (!existing) {
    await earningsService.createTransaction(vendorId, booking);
  }

  return booking;
};

module.exports = {
  getVendorBookings,
  getBookingById,
  approveBooking,
  rejectBooking,
  completeBooking,
};
