const Service = require("../models/service.model");
const ApiError = require("../utils/apiError");
const { SERVICE_STATUS } = require("../config/constants");
const { parsePagination, buildPaginationMeta } = require("../utils/pagination");

/**
 * Create a new service for the authenticated vendor.
 */
const createService = async (vendorId, payload) => {
  const service = await Service.create({ ...payload, vendorId });
  return service;
};

/**
 * Get all services belonging to a vendor (excludes soft-deleted).
 * Supports pagination and status filter.
 */
const getVendorServices = async (vendorId, query) => {
  const { page, limit, skip } = parsePagination(query);
  const filter = { vendorId };

  if (query.status && Object.values(SERVICE_STATUS).includes(query.status)) {
    filter.status = query.status;
  }

  if (query.category) {
    filter.category = new RegExp(query.category, "i");
  }

  const [services, total] = await Promise.all([
    Service.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Service.countDocuments(filter),
  ]);

  return { services, pagination: buildPaginationMeta(total, page, limit) };
};

/**
 * Get a single service owned by the vendor. Throws 404 if not owned or missing.
 */
const getVendorServiceById = async (vendorId, serviceId) => {
  const service = await Service.findOne({ _id: serviceId, vendorId });
  if (!service) throw ApiError.notFound("Service not found");
  return service;
};

/**
 * Update a vendor's own service. Only allowed fields are updated.
 */
const updateService = async (vendorId, serviceId, updates) => {
  const allowed = ["title", "category", "description", "price", "location", "images"];
  const sanitized = Object.fromEntries(
    Object.entries(updates).filter(([key]) => allowed.includes(key))
  );

  const service = await Service.findOneAndUpdate(
    { _id: serviceId, vendorId, isDeleted: false },
    { $set: sanitized },
    { new: true, runValidators: true }
  );

  if (!service) throw ApiError.notFound("Service not found or access denied");
  return service;
};

/**
 * Soft-delete a service. Prevents hard deletion to preserve booking references.
 */
const deleteService = async (vendorId, serviceId) => {
  const service = await Service.findOneAndUpdate(
    { _id: serviceId, vendorId, isDeleted: false },
    { $set: { isDeleted: true, deletedAt: new Date() } },
    { new: true }
  );

  if (!service) throw ApiError.notFound("Service not found or already deleted");
  return service;
};

/**
 * Toggle active/inactive status.
 */
const toggleServiceStatus = async (vendorId, serviceId) => {
  const service = await Service.findOne({ _id: serviceId, vendorId, isDeleted: false });
  if (!service) throw ApiError.notFound("Service not found");

  service.status =
    service.status === SERVICE_STATUS.ACTIVE
      ? SERVICE_STATUS.INACTIVE
      : SERVICE_STATUS.ACTIVE;

  await service.save();
  return service;
};

module.exports = {
  createService,
  getVendorServices,
  getVendorServiceById,
  updateService,
  deleteService,
  toggleServiceStatus,
};
