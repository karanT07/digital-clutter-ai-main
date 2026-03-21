const SupportTicket = require("../models/SupportTicket");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/apiResponse");
const { ApiError } = require("../utils/httpError");

const getSupportResources = asyncHandler(async (req, res) => {
  sendResponse(res, 200, "Support resources loaded successfully.", {
    categories: [
      {
        title: "AI Getting Started Guide",
        slug: "ai-getting-started-guide",
        description: "Learn the basics of AI-powered digital organization.",
      },
      {
        title: "Privacy & Security",
        slug: "privacy-and-security",
        description: "Understand how data is protected and encrypted.",
      },
      {
        title: "Integrations",
        slug: "integrations",
        description: "Connect cloud drives and work tools to the platform.",
      },
    ],
    quickLinks: ["Reset Password", "Billing & Invoice", "API Documentation"],
  });
});

const createSupportTicket = asyncHandler(async (req, res) => {
  const { fullName, email, category, description } = req.body;

  if (!fullName || !email || !category || !description) {
    throw new ApiError(400, "fullName, email, category, and description are required.");
  }

  const ticket = await SupportTicket.create({
    user: req.user ? req.user._id : null,
    fullName,
    email,
    category,
    description,
  });

  sendResponse(res, 201, "Support ticket created successfully.", { ticket });
});

module.exports = {
  getSupportResources,
  createSupportTicket,
};
