const express = require("express");

const { getDashboard } = require("../controllers/dashboardController");
const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Dashboard
router.get("/", isAuthenticated, getDashboard);

module.exports = router;