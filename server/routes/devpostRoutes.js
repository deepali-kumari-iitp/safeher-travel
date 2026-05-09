const express = require("express");

const router = express.Router();

const { getHackathons } = require("../controllers/devpostController");

router.get("/", getHackathons);

module.exports = router;
