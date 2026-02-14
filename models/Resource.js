const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    category: String,
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["available", "requested", "completed"],
      default: "available",
    },
  },
  { timestamps: true }
);
const Resource = mongoose.model("Resource", resourceSchema);
module.exports = Resource;
