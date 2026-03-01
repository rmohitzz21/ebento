const Transaction = require("../models/transaction.model");
const Withdraw = require("../models/withdraw.model");
const ApiError = require("../utils/apiError");
const { TRANSACTION_STATUS, WITHDRAW_STATUS } = require("../config/constants");
const { parsePagination, buildPaginationMeta } = require("../utils/pagination");

/**
 * Create a transaction record when a booking is completed.
 * Calculates commission and vendor net earning.
 */
const createTransaction = async (vendorId, booking) => {
  const commissionRate = parseFloat(process.env.COMMISSION_RATE) || 0.15;
  const totalAmount = booking.totalAmount;
  const commissionAmount = parseFloat((totalAmount * commissionRate).toFixed(2));
  const vendorEarning = parseFloat((totalAmount - commissionAmount).toFixed(2));

  const transaction = await Transaction.create({
    vendorId,
    bookingId: booking._id,
    totalAmount,
    commissionRate,
    commissionAmount,
    vendorEarning,
    status: TRANSACTION_STATUS.PENDING,
  });

  return transaction;
};

/**
 * Aggregate earnings summary for a vendor:
 * - totalEarnings
 * - commissionDeducted
 * - totalWithdrawn (approved withdrawals)
 * - withdrawableBalance
 */
const getEarningsSummary = async (vendorId) => {
  const [earningsAgg, withdrawAgg] = await Promise.all([
    Transaction.aggregate([
      { $match: { vendorId } },
      {
        $group: {
          _id: null,
          totalEarnings: { $sum: "$vendorEarning" },
          commissionDeducted: { $sum: "$commissionAmount" },
          grossRevenue: { $sum: "$totalAmount" },
          count: { $sum: 1 },
        },
      },
    ]),
    Withdraw.aggregate([
      {
        $match: {
          vendorId,
          status: WITHDRAW_STATUS.APPROVED,
        },
      },
      {
        $group: {
          _id: null,
          totalWithdrawn: { $sum: "$amount" },
        },
      },
    ]),
  ]);

  const earning = earningsAgg[0] || {
    totalEarnings: 0,
    commissionDeducted: 0,
    grossRevenue: 0,
    count: 0,
  };

  const totalWithdrawn = withdrawAgg[0]?.totalWithdrawn || 0;
  const withdrawableBalance = parseFloat(
    (earning.totalEarnings - totalWithdrawn).toFixed(2)
  );

  return {
    grossRevenue: earning.grossRevenue,
    commissionDeducted: earning.commissionDeducted,
    totalEarnings: earning.totalEarnings,
    totalWithdrawn,
    withdrawableBalance: Math.max(withdrawableBalance, 0),
    completedBookings: earning.count,
  };
};

/**
 * List transaction history for a vendor with pagination.
 */
const getTransactionHistory = async (vendorId, query) => {
  const { page, limit, skip } = parsePagination(query);
  const filter = { vendorId };

  if (query.status && Object.values(TRANSACTION_STATUS).includes(query.status)) {
    filter.status = query.status;
  }

  const [transactions, total] = await Promise.all([
    Transaction.find(filter)
      .populate("bookingId", "eventDate bookingStatus")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Transaction.countDocuments(filter),
  ]);

  return { transactions, pagination: buildPaginationMeta(total, page, limit) };
};

module.exports = { createTransaction, getEarningsSummary, getTransactionHistory };
