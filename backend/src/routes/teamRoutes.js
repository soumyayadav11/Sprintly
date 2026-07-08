const express = require("express");

const {
  createTeam,
  getMyTeams,
} = require("../controllers/teamController");

const {
  isAuthenticated,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Create Team
router.post("/create", isAuthenticated, createTeam);

// Get My Teams
router.get("/my-teams", isAuthenticated, getMyTeams);

module.exports = router;