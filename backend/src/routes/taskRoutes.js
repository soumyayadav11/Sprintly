const express = require("express");

const {
  createTask,
  getMyTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Create Task
router.post("/create", isAuthenticated, createTask);

// Get My Tasks
router.get("/my-tasks", isAuthenticated, getMyTasks);

// Update Task
router.put("/:id", isAuthenticated, updateTask);

// Delete Task
router.delete("/:id", isAuthenticated, deleteTask);

module.exports = router;