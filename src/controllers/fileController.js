const FileItem = require("../models/FileItem");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");
const { ApiError } = require("../utils/httpError");
const buildPagination = require("../utils/pagination");

const getFiles = asyncHandler(async (req, res) => {
  const { page, limit, skip } = buildPagination(req);
  const filters = { owner: req.user._id };

  if (req.query.folder) {
    filters.folder = req.query.folder;
  }

  if (req.query.fileType) {
    filters.fileType = req.query.fileType;
  }

  if (req.query.favorite === "true") {
    filters.isFavorite = true;
  }

  const [items, total] = await Promise.all([
    FileItem.find(filters).sort({ updatedAt: -1 }).skip(skip).limit(limit),
    FileItem.countDocuments(filters),
  ]);

  sendResponse(res, 200, "Files loaded successfully.", {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  });
});

const getFolderSummary = asyncHandler(async (req, res) => {
  const summary = await FileItem.aggregate([
    { $match: { owner: req.user._id } },
    {
      $group: {
        _id: "$folder",
        totalFiles: { $sum: 1 },
        totalBytes: { $sum: "$sizeBytes" },
      },
    },
    { $sort: { totalFiles: -1 } },
  ]);

  sendResponse(res, 200, "Folder summary loaded successfully.", {
    folders: summary.map((folder) => ({
      folder: folder._id,
      totalFiles: folder.totalFiles,
      totalBytes: folder.totalBytes,
    })),
  });
});

const getFileById = asyncHandler(async (req, res) => {
  const file = await FileItem.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!file) {
    throw new ApiError(404, "File not found.");
  }

  sendResponse(res, 200, "File details loaded successfully.", { file });
});

const createFile = asyncHandler(async (req, res) => {
  const { name, fileType, extension, folder, sizeBytes, tags, summary, aiStatus } = req.body;

  if (!name || !fileType || !extension) {
    throw new ApiError(400, "name, fileType, and extension are required.");
  }

  const file = await FileItem.create({
    owner: req.user._id,
    name,
    fileType,
    extension,
    folder: folder || "Inbox",
    sizeBytes: sizeBytes || 0,
    tags: Array.isArray(tags) ? tags : [],
    summary: summary || "",
    aiStatus: aiStatus || "processing",
    uploadStatus: "uploaded",
    uploadedAt: new Date(),
  });

  sendResponse(res, 201, "File record created successfully.", { file });
});

const updateFile = asyncHandler(async (req, res) => {
  const file = await FileItem.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true, runValidators: true }
  );

  if (!file) {
    throw new ApiError(404, "File not found.");
  }

  sendResponse(res, 200, "File updated successfully.", { file });
});

const deleteFile = asyncHandler(async (req, res) => {
  const file = await FileItem.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!file) {
    throw new ApiError(404, "File not found.");
  }

  sendResponse(res, 200, "File deleted successfully.");
});

module.exports = {
  getFiles,
  getFolderSummary,
  getFileById,
  createFile,
  updateFile,
  deleteFile,
};
