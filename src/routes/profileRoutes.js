const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { getProfile, updateProfile } = require("../controllers/profileController");

const router = express.Router();

router.use(protect);
router.get("/", getProfile);
router.patch("/", updateProfile);

module.exports = router;
