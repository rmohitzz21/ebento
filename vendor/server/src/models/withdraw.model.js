const mongoose = require("mongoose");
const { WITHDRAW_STATUS } = require("../config/constants");

const withdrawSchema = new mongoose.Schema(
  {
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: [true, "Withdrawal amount is required"],
      min: [1, "Minimum withdrawal amount is 1"],
    },
    status: {
      type: String,
      enum: Object.values(WITHDRAW_STATUS),
      default: WITHDRAW_STATUS.PENDING,
    },
    processedAt: {
      type: Date,
      default: null,
    },
    adminNote: {
      type: String,
      trim: true,
    },
    requestedAt: {
      type: Date,
      default: Date.now,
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

// Indexes
withdrawSchema.index({ vendorId: 1 });
withdrawSchema.index({ vendorId: 1, status: 1 });
withdrawSchema.index({ requestedAt: -1 });

const Withdraw = mongoose.model("Withdraw", withdrawSchema);
module.exports = Withdraw;
