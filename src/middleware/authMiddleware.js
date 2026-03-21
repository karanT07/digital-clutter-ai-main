const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { ApiError } = require("../utils/httpError");
const { verifyToken } = require("../utils/token");

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new ApiError(401, "Authorization token is required.");
  }

  const payload = verifyToken(token);
  const user = await User.findById(payload.sub);

  if (!user) {
    throw new ApiError(401, "User not found for this token.");
  }

  if (user.sessionVersion !== payload.version) {
    throw new ApiError(401, "This session has expired. Please log in again.");
  }

  req.user = user;
  req.tokenPayload = payload;
  next();
});

module.exports = {
  protect,
};
