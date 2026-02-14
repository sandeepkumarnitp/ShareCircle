const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
    },
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    message: String,
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);
const Request = mongoose.model("Request", requestSchema);
module.exports = Request;
