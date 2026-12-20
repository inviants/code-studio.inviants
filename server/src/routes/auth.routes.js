
import express from "express";
import rateLimit from "express-rate-limit";

import {
  signup,
  verifyEmail,
  login,
  getProfile,
} from "../controllers/auth.controller.js";

import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router();

const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
});

const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
});

router.post("/signup", signupLimiter, signup);
router.post("/verify-email", otpLimiter, verifyEmail);
router.post("/login", loginLimiter, login);

router.get("/profile", authenticateUser, getProfile);

export default router;
