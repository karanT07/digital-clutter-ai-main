const mongoose = require("mongoose");

const fileItemSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    fileType: {
      type: String,
      required: true,
      trim: true,
    },
    extension: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      default: "application/octet-stream",
      trim: true,
    },
    folder: {
      type: String,
      default: "General",
      trim: true,
    },
    sizeBytes: {
      type: Number,
      default: 0,
      min: 0,
    },
    previewUrl: {
      type: String,
      default: "",
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    summary: {
      type: String,
      default: "",
      trim: true,
    },
    aiStatus: {
      type: String,
      enum: ["cleaned", "duplicates_found", "optimized", "organized", "processing"],
      default: "organized",
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
    isDuplicate: {
      type: Boolean,
      default: false,
    },
    uploadStatus: {
      type: String,
      enum: ["uploaded", "processing", "completed"],
      default: "completed",
    },
    uploadedAt: Date,
    lastOpenedAt: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FileItem", fileItemSchema);
