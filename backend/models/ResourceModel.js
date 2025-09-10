const mongoose = require("mongoose");

const resourceSchema = mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ["PDF", "VIDEO", "FAQ"], required: true },
  description: { type: String },
  thumbnailUrl: { type: String },
  contentUrl: { type: String }, // Link to PDF file or video
  isLocked: { type: Boolean, default: false },
  unlockRequirement: { type: String }, // e.g., "Invite 1 friend"
});

const Resource = mongoose.model("Resource", resourceSchema);
module.exports = Resource;
