const mongoose = require("mongoose");
const { SERVICE_STATUS } = require("../config/constants");

const serviceSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: "Cannot upload more than 10 images",
      },
    },
    status: {
      type: String,
      enum: Object.values(SERVICE_STATUS),
      default: SERVICE_STATUS.ACTIVE,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Indexes for fast queries
serviceSchema.index({ vendorId: 1 });
serviceSchema.index({ vendorId: 1, isDeleted: 1 });
serviceSchema.index({ status: 1, isDeleted: 1 });
serviceSchema.index({ category: 1 });

// Automatically exclude soft-deleted documents unless explicitly asked
serviceSchema.pre(/^find/, function (next) {
  if (this.getOptions()._includeDeleted) return next();
  this.find({ isDeleted: false });
  next();
});

const Service = mongoose.model("Service", serviceSchema);
module.exports = Service;
