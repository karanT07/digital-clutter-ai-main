const crypto = require("crypto");
const { ApiError } = require("./httpError");

const getSecret = () => process.env.APP_SECRET || "digital-clutter-ai-dev-secret";

const encodeBase64Url = (value) => Buffer.from(value).toString("base64url");
const decodeBase64Url = (value) => Buffer.from(value, "base64url").toString("utf8");

const sign = (payload) =>
  crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");

const createToken = ({ userId, version }) => {
  const payload = JSON.stringify({
    sub: userId,
    version,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
  });

  const encodedPayload = encodeBase64Url(payload);
  const signature = sign(encodedPayload);

  return `${encodedPayload}.${signature}`;
};

const verifyToken = (token) => {
  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature) {
    throw new ApiError(401, "Invalid token format.");
  }

  const expectedSignature = sign(encodedPayload);

  if (signature !== expectedSignature) {
    throw new ApiError(401, "Invalid token signature.");
  }

  const payload = JSON.parse(decodeBase64Url(encodedPayload));

  if (payload.exp < Date.now()) {
    throw new ApiError(401, "Token has expired.");
  }

  return payload;
};

module.exports = {
  createToken,
  verifyToken,
};
