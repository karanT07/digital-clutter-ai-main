const FileItem = require("../models/FileItem");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");

const getAnalyticsOverview = asyncHandler(async (req, res) => {
  const files = await FileItem.find({ owner: req.user._id });
  const totalBytes = files.reduce((sum, file) => sum + file.sizeBytes, 0);

  const fileTypeMap = files.reduce((accumulator, file) => {
    accumulator[file.fileType] = (accumulator[file.fileType] || 0) + 1;
    return accumulator;
  }, {});

  const tagMap = files.flatMap((file) => file.tags).reduce((accumulator, tag) => {
    accumulator[tag] = (accumulator[tag] || 0) + 1;
    return accumulator;
  }, {});

  const eventLog = files.slice(0, 5).map((file) => ({
    id: file._id,
    title: `${file.aiStatus.replace(/_/g, " ")}: ${file.name}`,
    description: file.summary || "AI processed this file and refreshed its metadata.",
    createdAt: file.updatedAt,
    status: file.isDuplicate ? "action_needed" : "completed",
  }));

  sendResponse(res, 200, "Analytics overview loaded successfully.", {
    analytics: {
      totalFiles: files.length,
      totalStorageBytes: totalBytes,
      efficiencyScore: req.user.clutterScore,
      storageByType: Object.entries(fileTypeMap).map(([fileType, count]) => ({
        fileType,
        count,
      })),
      popularTags: Object.entries(tagMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([tag, count]) => ({ tag, count })),
      eventLog,
    },
  });
});

module.exports = {
  getAnalyticsOverview,
};
