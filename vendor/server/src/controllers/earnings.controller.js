const earningsService = require("../services/earnings.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const getSummary = asyncHandler(async (req, res) => {
  const summary = await earningsService.getEarningsSummary(req.user._id);
  return new ApiResponse(200, "Earnings summary fetched", { summary }).send(res);
});

const getTransactions = asyncHandler(async (req, res) => {
  const result = await earningsService.getTransactionHistory(req.user._id, req.query);
  return new ApiResponse(200, "Transaction history fetched", result).send(res);
});

module.exports = { getSummary, getTransactions };
