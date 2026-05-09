const express = require("express");
const router = express.Router();
const { createTravel } = require("../controllers/travelController");
const protect = require("../middleware/authMiddleware");
const { getMatches } = require("../controllers/travelController");

// protected route
router.post("/create", protect, createTravel);
router.post("/match", protect, getMatches);

module.exports = router;
