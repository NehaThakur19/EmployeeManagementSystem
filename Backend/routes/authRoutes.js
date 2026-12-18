const express = require("express");

const {
    registerUser,
    loginUser,
    verifyEmail,
    getMe
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/verify-email/:token", verifyEmail);

router.get("/me", authMiddleware, getMe);

module.exports = router;