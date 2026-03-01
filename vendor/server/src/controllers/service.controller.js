const serviceService = require("../services/service.service");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const create = asyncHandler(async (req, res) => {
  const service = await serviceService.createService(req.user._id, req.body);
  return new ApiResponse(201, "Service created successfully", { service }).send(res);
});

const getAll = asyncHandler(async (req, res) => {
  const result = await serviceService.getVendorServices(req.user._id, req.query);
  return new ApiResponse(200, "Services fetched", result).send(res);
});

const getOne = asyncHandler(async (req, res) => {
  const service = await serviceService.getVendorServiceById(req.user._id, req.params.id);
  return new ApiResponse(200, "Service fetched", { service }).send(res);
});

const update = asyncHandler(async (req, res) => {
  const service = await serviceService.updateService(req.user._id, req.params.id, req.body);
  return new ApiResponse(200, "Service updated successfully", { service }).send(res);
});

const remove = asyncHandler(async (req, res) => {
  await serviceService.deleteService(req.user._id, req.params.id);
  return new ApiResponse(200, "Service deleted successfully").send(res);
});

const toggleStatus = asyncHandler(async (req, res) => {
  const service = await serviceService.toggleServiceStatus(req.user._id, req.params.id);
  return new ApiResponse(200, `Service is now ${service.status}`, { service }).send(res);
});

module.exports = { create, getAll, getOne, update, remove, toggleStatus };


