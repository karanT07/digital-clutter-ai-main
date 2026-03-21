const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");

const getProfile = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Profile loaded successfully.", {
    profile: {
      id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      jobTitle: req.user.jobTitle,
      bio: req.user.bio,
      avatarUrl: req.user.avatarUrl,
      clutterScore: req.user.clutterScore,
      subscription: req.user.subscription,
      security: req.user.security,
    },
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { fullName, jobTitle, bio, avatarUrl } = req.body;

  if (fullName !== undefined) req.user.fullName = fullName;
  if (jobTitle !== undefined) req.user.jobTitle = jobTitle;
  if (bio !== undefined) req.user.bio = bio;
  if (avatarUrl !== undefined) req.user.avatarUrl = avatarUrl;

  await req.user.save();

  sendResponse(res, 200, "Profile updated successfully.", {
    profile: {
      id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      jobTitle: req.user.jobTitle,
      bio: req.user.bio,
      avatarUrl: req.user.avatarUrl,
    },
  });
});

module.exports = {
  getProfile,
  updateProfile,
};
