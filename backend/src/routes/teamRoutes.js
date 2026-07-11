const express = require("express");

const {
  createTeam,
  getMyTeams,
  addMember,
} = require("../controllers/teamController");

const {
  isAuthenticated,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Create Team
router.post("/create", isAuthenticated, createTeam);

// Get My Teams
router.get("/my-teams", isAuthenticated, getMyTeams);

// Add Member
router.put("/:id/add-member", isAuthenticated, addMember);

module.exports = router;