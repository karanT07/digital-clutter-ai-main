const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");

const getSettings = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Settings loaded successfully.", {
    settings: {
      account: {
        fullName: req.user.fullName,
        email: req.user.email,
        bio: req.user.bio,
      },
      security: req.user.security,
      preferences: req.user.preferences,
      integrations: req.user.integrations,
      subscription: req.user.subscription,
    },
  });
});

const updateSettings = asyncHandler(async (req, res) => {
  const { preferences, security, integrations } = req.body;

  if (preferences) {
    req.user.preferences = {
      ...req.user.preferences.toObject(),
      ...preferences,
    };
  }

  if (security) {
    req.user.security = {
      ...req.user.security.toObject(),
      ...security,
    };
  }

  if (Array.isArray(integrations)) {
    req.user.integrations = integrations;
  }

  await req.user.save();

  sendResponse(res, 200, "Settings updated successfully.", {
    settings: {
      preferences: req.user.preferences,
      security: req.user.security,
      integrations: req.user.integrations,
    },
  });
});

module.exports = {
  getSettings,
  updateSettings,
};
