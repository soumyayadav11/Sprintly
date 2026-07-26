const express = require("express");

const {
  createTeam,
  getMyTeams,
  addMember,
  removeMember,
  updateTeam,
  deleteTeam,
} = require("../controllers/teamController");

const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Team
router.post("/create", isAuthenticated, createTeam);

// Get My Teams
router.get("/my-teams", isAuthenticated, getMyTeams);

// Add Member
router.put("/:id/add-member", isAuthenticated, addMember);

// Remove Member
router.put("/:id/remove-member", isAuthenticated, removeMember);

// Update Team
router.put("/:id", isAuthenticated, updateTeam);
router.delete("/:id", isAuthenticated, deleteTeam);

module.exports = router;