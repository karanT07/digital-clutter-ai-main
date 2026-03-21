const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { getSettings, updateSettings } = require("../controllers/settingsController");

const router = express.Router();

router.use(protect);
router.get("/", getSettings);
router.patch("/", updateSettings);

module.exports = router;
