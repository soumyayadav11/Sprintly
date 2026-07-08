const express = require("express");

const {
  createProject,
  getTeamProjects,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Project
router.post("/create", isAuthenticated, createProject);

// Get Team Projects
router.get("/team/:teamId", isAuthenticated, getTeamProjects);

// Update Project
router.put("/update/:projectId", isAuthenticated, updateProject);

// Delete Project
router.delete("/delete/:projectId", isAuthenticated, deleteProject);

module.exports = router;