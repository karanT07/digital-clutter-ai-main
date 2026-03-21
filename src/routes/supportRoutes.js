const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const {
  getSupportResources,
  createSupportTicket,
} = require("../controllers/supportController");

const router = express.Router();

router.get("/resources", getSupportResources);
router.post("/tickets", createSupportTicket);
router.get("/my-tickets", protect, async (req, res) => {
  res.json({
    success: true,
    message: "You can extend this route to list the current user's tickets.",
  });
});

module.exports = router;
