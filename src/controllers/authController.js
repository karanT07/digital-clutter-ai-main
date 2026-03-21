const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");
const { ApiError } = require("../utils/httpError");
const { hashPassword, comparePassword } = require("../utils/hash");
const { createToken } = require("../utils/token");

const buildAuthPayload = (user) => ({
  user: {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    jobTitle: user.jobTitle,
    bio: user.bio,
    avatarUrl: user.avatarUrl,
  },
  token: createToken({
    userId: user._id.toString(),
    version: user.sessionVersion,
  }),
});

const register = asyncHandler(async (req, res) => {
  const { fullName, email, password, jobTitle } = req.body;

  if (!fullName || !email || !password) {
    throw new ApiError(400, "fullName, email, and password are required.");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    throw new ApiError(409, "A user with this email already exists.");
  }

  const user = await User.create({
    fullName,
    email,
    passwordHash: hashPassword(password),
    jobTitle: jobTitle || "Digital Curator",
  });

  sendResponse(res, 201, "Account created successfully.", buildAuthPayload(user));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "email and password are required.");
  }

  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user || !comparePassword(password, user.passwordHash)) {
    throw new ApiError(401, "Invalid email or password.");
  }

  user.security.activeSessions += 1;
  await user.save();

  sendResponse(res, 200, "Logged in successfully.", buildAuthPayload(user));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Current user loaded successfully.", {
    user: {
      id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      jobTitle: req.user.jobTitle,
      bio: req.user.bio,
      avatarUrl: req.user.avatarUrl,
      preferences: req.user.preferences,
      subscription: req.user.subscription,
      security: req.user.security,
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  req.user.sessionVersion += 1;
  req.user.security.activeSessions = 1;
  await req.user.save();

  sendResponse(res, 200, "Logged out successfully from existing sessions.");
});

module.exports = {
  register,
  login,
  getCurrentUser,
  logout,
};
