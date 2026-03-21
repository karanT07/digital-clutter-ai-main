const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const {
  getFiles,
  getFolderSummary,
  getFileById,
  createFile,
  updateFile,
  deleteFile,
} = require("../controllers/fileController");

const router = express.Router();

router.use(protect);
router.get("/", getFiles);
router.get("/folders/summary", getFolderSummary);
router.get("/:id", getFileById);
router.post("/", createFile);
router.patch("/:id", updateFile);
router.delete("/:id", deleteFile);

module.exports = router;
