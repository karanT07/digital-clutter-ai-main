const FileItem = require("../models/FileItem");
const Notification = require("../models/Notification");
const sendResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const bytesToGB = (value) => Number((value / 1024 / 1024 / 1024).toFixed(1));

const getOverview = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [files, notifications] = await Promise.all([
    FileItem.find({ owner: userId }).sort({ updatedAt: -1 }),
    Notification.find({ user: userId }).sort({ createdAt: -1 }).limit(5),
  ]);

  const totalStorageBytes = files.reduce((sum, file) => sum + file.sizeBytes, 0);
  const duplicateCount = files.filter((file) => file.isDuplicate).length;
  const cleanedToday = files.filter((file) => {
    const uploaded = file.uploadedAt || file.createdAt;
    return new Date(uploaded).toDateString() === new Date().toDateString();
  }).length;

  const popularTags = [...new Set(files.flatMap((file) => file.tags))].slice(0, 5);

  sendResponse(res, 200, "Dashboard overview loaded successfully.", {
    overview: {
      userName: req.user.fullName,
      totalFiles: files.length,
      totalStorage: {
        usedBytes: totalStorageBytes,
        usedGB: bytesToGB(totalStorageBytes),
        quotaBytes: req.user.storageQuotaBytes,
        quotaGB: bytesToGB(req.user.storageQuotaBytes),
        usagePercent: Math.round((totalStorageBytes / req.user.storageQuotaBytes) * 100) || 0,
      },
      totalAiTags: files.reduce((sum, file) => sum + file.tags.length, 0),
      duplicateCount,
      cleanedToday,
      recentFiles: files.slice(0, 4),
      insight: {
        title: "Duplicate cleanup suggestion",
        message: `We found ${duplicateCount} files that look duplicated and can probably be archived.`,
      },
      recommendations: [
        {
          type: "smart_collection",
          title: "Receipts for Q1 Taxes",
          description: "AI grouped documents that match your tax and invoice workflow.",
        },
        {
          type: "security",
          title: "Protect sensitive data",
          description: "A few files contain personal information and may need encryption.",
        },
        {
          type: "optimization",
          title: "Clear old backups",
          description: "Old temporary backups can be archived to save storage.",
        },
      ],
      popularTags,
      notifications,
    },
  });
});

module.exports = {
  getOverview,
};
