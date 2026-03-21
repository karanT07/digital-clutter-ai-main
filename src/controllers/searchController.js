const FileItem = require("../models/FileItem");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");

const getSearchResults = asyncHandler(async (req, res) => {
  const { q = "", fileType, tag, startDate, endDate } = req.query;
  const filters = { owner: req.user._id };

  if (fileType) {
    filters.fileType = fileType;
  }

  if (tag) {
    filters.tags = tag;
  }

  if (startDate || endDate) {
    filters.createdAt = {};

    if (startDate) {
      filters.createdAt.$gte = new Date(startDate);
    }

    if (endDate) {
      filters.createdAt.$lte = new Date(endDate);
    }
  }

  if (q.trim()) {
    filters.$or = [
      { name: { $regex: q, $options: "i" } },
      { summary: { $regex: q, $options: "i" } },
      { tags: { $elemMatch: { $regex: q, $options: "i" } } },
      { folder: { $regex: q, $options: "i" } },
    ];
  }

  const results = await FileItem.find(filters).sort({ updatedAt: -1 }).limit(24);

  sendResponse(res, 200, "Search results loaded successfully.", {
    query: q,
    count: results.length,
    filters: {
      fileType: fileType || null,
      tag: tag || null,
      startDate: startDate || null,
      endDate: endDate || null,
    },
    results,
    tips: [
      'Try natural language queries like "last month invoices".',
      "Filter by file type when the result set feels too broad.",
    ],
  });
});

module.exports = {
  getSearchResults,
};
