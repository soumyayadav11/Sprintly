const express = require("express");

const {
  registerUser,
  loginUser,
  getMyProfile,
  getAllUsers,
} = require("../controllers/authController");
const {
  isAuthenticated,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ===========================
// Public Routes
// ===========================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// ===========================
// Protected Routes
// ===========================

// Get Logged-in User Profile
router.get("/me", isAuthenticated, getMyProfile);

// Admin Only Route (Test)
router.get(
  "/admin",
  isAuthenticated,
  authorizeRoles("Admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: `Welcome Admin ${req.user.name}`,
    });
  }
);
// Get All Users
router.get("/users", isAuthenticated, getAllUsers);
module.exports = router;