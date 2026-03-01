const Withdraw = require("../models/withdraw.model");
const ApiError = require("../utils/apiError");
const { WITHDRAW_STATUS } = require("../config/constants");
const { parsePagination, buildPaginationMeta } = require("../utils/pagination");
const earningsService = require("./earnings.service");

/**
 * Create a withdrawal request after validating available balance.
 */
const requestWithdrawal = async (vendorId, amount) => {
  const numAmount = parseFloat(amount);
  if (isNaN(numAmount) || numAmount <= 0) {
    throw ApiError.badRequest("Withdrawal amount must be a positive number");
  }

  // Check for an existing pending request
  const pendingRequest = await Withdraw.findOne({
    vendorId,
    status: WITHDRAW_STATUS.PENDING,
  });
  if (pendingRequest) {
    throw ApiError.conflict(
      "You already have a pending withdrawal request. Please wait for it to be processed"
    );
  }

  // Validate against available balance
  const summary = await earningsService.getEarningsSummary(vendorId);
  if (numAmount > summary.withdrawableBalance) {
    throw ApiError.badRequest(
      `Requested amount (${numAmount}) exceeds withdrawable balance (${summary.withdrawableBalance})`
    );
  }

  const withdraw = await Withdraw.create({
    vendorId,
    amount: numAmount,
    status: WITHDRAW_STATUS.PENDING,
  });

  return withdraw;
};

/**
 * Get paginated withdrawal history for a vendor.
 */
const getWithdrawHistory = async (vendorId, query) => {
  const { page, limit, skip } = parsePagination(query);
  const filter = { vendorId };

  if (query.status && Object.values(WITHDRAW_STATUS).includes(query.status)) {
    filter.status = query.status;
  }

  const [history, total] = await Promise.all([
    Withdraw.find(filter).sort({ requestedAt: -1 }).skip(skip).limit(limit),
    Withdraw.countDocuments(filter),
  ]);

  return { history, pagination: buildPaginationMeta(total, page, limit) };
};

module.exports = { requestWithdrawal, getWithdrawHistory };
