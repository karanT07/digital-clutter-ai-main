const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const {
  register,
  login,
  getCurrentUser,
  logout,
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getCurrentUser);
router.post("/logout", protect, logout);

module.exports = router;
