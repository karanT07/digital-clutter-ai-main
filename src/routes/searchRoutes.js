const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { getSearchResults } = require("../controllers/searchController");

const router = express.Router();

router.get("/", protect, getSearchResults);

module.exports = router;
