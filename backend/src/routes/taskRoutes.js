const express = require("express");

const { createTask } = require("../controllers/taskController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", isAuthenticated, createTask);

module.exports = router;
