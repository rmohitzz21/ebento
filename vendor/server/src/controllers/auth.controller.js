const authService = require("../services/auth.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.registerVendor(req.body);
  return new ApiResponse(201, "Registration successful. Awaiting admin approval", {
    user,
    token,
  }).send(res);
});

const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.loginVendor(req.body);
  return new ApiResponse(200, "Login successful", { user, token }).send(res);
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user._id);
  return new ApiResponse(200, "Profile fetched", { user }).send(res);
});

module.exports = { register, login, getMe };
