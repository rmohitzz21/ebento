const withdrawService = require("../services/withdraw.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const requestWithdraw = asyncHandler(async (req, res) => {
  const withdraw = await withdrawService.requestWithdrawal(
    req.user._id,
    req.body.amount
  );
  return new ApiResponse(201, "Withdrawal request submitted successfully", {
    withdraw,
  }).send(res);
});

const getHistory = asyncHandler(async (req, res) => {
  const result = await withdrawService.getWithdrawHistory(req.user._id, req.query);
  return new ApiResponse(200, "Withdrawal history fetched", result).send(res);
});

module.exports = { requestWithdraw, getHistory };
