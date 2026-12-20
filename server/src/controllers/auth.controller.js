
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { supabaseAdmin } from "../config/database.js";
import { generateOTP, verifyOTP } from "../services/otp.service.js";
import { sendOTPEmail } from "../services/email.service.js";

const createToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// SIGNUP
export const signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    const { data: existingUser, error: fetchError } =
      await supabaseAdmin
        .from("app_users")
        .select("id, is_verified")
        .eq("email", normalizedEmail)
        .maybeSingle();

    if (fetchError) {
      throw fetchError;
    }

    if (existingUser?.is_verified) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    let user;

    if (existingUser) {
      const { data, error } = await supabaseAdmin
        .from("app_users")
        .update({
          full_name: fullName.trim(),
          password_hash: passwordHash,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingUser.id)
        .select("id, full_name, email")
        .single();

      if (error) throw error;
      user = data;
    } else {
      const { data, error } = await supabaseAdmin
        .from("app_users")
        .insert({
          full_name: fullName.trim(),
          email: normalizedEmail,
          password_hash: passwordHash,
          is_verified: false,
        })
        .select("id, full_name, email")
        .single();

      if (error) throw error;
      user = data;
    }

    const otp = generateOTP(normalizedEmail);

    await sendOTPEmail(normalizedEmail, otp);

    return res.status(201).json({
      success: true,
      message: "OTP sent to your email address",
      userId: user.id,
    });
  } catch (error) {
    console.error("Signup error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to complete signup. Please try again.",
    });
  }
};

// VERIFY EMAIL OTP
export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const isValid = verifyOTP(normalizedEmail, String(otp));

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    const { data: user, error } = await supabaseAdmin
      .from("app_users")
      .update({
        is_verified: true,
        updated_at: new Date().toISOString(),
      })
      .eq("email", normalizedEmail)
      .eq("is_verified", false)
      .select("id, full_name, email")
      .single();

    if (error || !user) {
      throw error || new Error("User not found");
    }

    const token = createToken(user);

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
      token,
      user,
    });
  } catch (error) {
    console.error("Email verification error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to verify email",
    });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const { data: user, error } = await supabaseAdmin
      .from("app_users")
      .select("*")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (error) throw error;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!user.is_verified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    const token = createToken(user);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to login. Please try again.",
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { data: user, error } = await supabaseAdmin
      .from("app_users")
      .select("id, full_name, email, is_verified, created_at")
      .eq("id", req.user.id)
      .single();

    if (error || !user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Profile error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile",
    });
  }
};
