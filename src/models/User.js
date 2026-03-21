const mongoose = require("mongoose");

const integrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["connected", "needs_reauth", "disconnected"],
      default: "connected",
    },
    lastSyncedAt: Date,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      default: "",
      trim: true,
    },
    bio: {
      type: String,
      default: "",
      trim: true,
    },
    avatarUrl: {
      type: String,
      default: "",
      trim: true,
    },
    sessionVersion: {
      type: Number,
      default: 1,
    },
    clutterScore: {
      type: Number,
      default: 94,
    },
    storageQuotaBytes: {
      type: Number,
      default: 500 * 1024 * 1024 * 1024,
    },
    subscription: {
      plan: {
        type: String,
        default: "Pro Plan",
      },
      renewsOn: Date,
    },
    security: {
      twoFactorEnabled: {
        type: Boolean,
        default: true,
      },
      activeSessions: {
        type: Number,
        default: 1,
      },
    },
    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark", "system"],
        default: "light",
      },
      aiPersonalizationAccepted: {
        type: Boolean,
        default: false,
      },
      emailNotifications: {
        type: Boolean,
        default: true,
      },
    },
    integrations: {
      type: [integrationSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
