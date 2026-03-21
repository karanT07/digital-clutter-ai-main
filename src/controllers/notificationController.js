const Notification = require("../models/Notification");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");
const { ApiError } = require("../utils/httpError");

const getNotifications = asyncHandler(async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });

  sendResponse(res, 200, "Notifications loaded successfully.", {
    items,
    unreadCount: items.filter((item) => !item.isRead).length,
  });
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );

  if (!notification) {
    throw new ApiError(404, "Notification not found.");
  }

  sendResponse(res, 200, "Notification marked as read.", { notification });
});

module.exports = {
  getNotifications,
  markAsRead,
};
