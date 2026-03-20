const mongoose = require("mongoose");

const clutterItemSchema = new mongoose.Schema(
  {
    // A short name for the digital item, like "Old Screenshot" or "Resume Draft"
    title: {
      type: String,
      required: true,
      trim: true,
    },
    // Describes what type of item it is
    category: {
      type: String,
      default: "uncategorized",
      trim: true,
    },
    // Stores whether the item has been reviewed by the user
    isReviewed: {
      type: Boolean,
      default: false,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

const ClutterItem = mongoose.model("ClutterItem", clutterItemSchema);

module.exports = ClutterItem;
