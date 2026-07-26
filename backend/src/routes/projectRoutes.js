const express = require("express");

const {
  createProject,
  getMyProjects,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Project
router.post("/create", isAuthenticated, createProject);

router.get("/my-projects", isAuthenticated, getMyProjects);

router.put("/:id", isAuthenticated, updateProject);

router.delete("/:id", isAuthenticated, deleteProject);
module.exports = router;