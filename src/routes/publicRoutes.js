const express = require("express");

const { getPublicContent } = require("../controllers/publicController");

const router = express.Router();

router.get("/", getPublicContent);

module.exports = router;
