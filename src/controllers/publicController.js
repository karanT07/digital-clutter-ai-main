const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");

const getPublicContent = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Public content loaded successfully.", {
    landing: {
      brand: "Digital Clutter AI",
      tagline: "Intelligent Surface",
      heroMessage: "Turn digital chaos into a curated workspace.",
    },
    features: [
      "AI file tagging",
      "Duplicate detection",
      "Smart search",
      "Usage analytics",
    ],
    pricing: [
      { name: "Starter", priceMonthly: 9 },
      { name: "Pro", priceMonthly: 29 },
      { name: "Business", priceMonthly: 99 },
    ],
    about: {
      mission: "Help people understand, organize, and trust their digital spaces.",
    },
  });
});

module.exports = {
  getPublicContent,
};
