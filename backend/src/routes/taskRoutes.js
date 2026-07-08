const express = require("express");

const {
  createTask,
  getMyTasks,
} = require("../controllers/taskController");

const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Task
router.post("/create", isAuthenticated, createTask);

// Get My Tasks
router.get("/my-tasks", isAuthenticated, getMyTasks);

module.exports = router;