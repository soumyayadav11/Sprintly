const express = require("express");

const router = express.Router();

const {
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/profileController");

const {
  isAuthenticated,
} = require("../middleware/authMiddleware");

// ===============================
// Profile Routes
// ===============================

// Get Logged In User Profile
router.get("/", isAuthenticated, getProfile);

// Update Profile
router.put("/update", isAuthenticated, updateProfile);

// Change Password
router.put("/change-password", isAuthenticated, changePassword);

module.exports = router;