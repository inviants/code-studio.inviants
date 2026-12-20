
import crypto from "crypto";

const otpStore = new Map();

const OTP_EXPIRY = 5 * 60 * 1000;

export const generateOTP = (email) => {
  const otp = crypto.randomInt(100000, 1000000).toString();

  const otpHash = crypto
    .createHash("sha256")
    .update(otp)
    .digest("hex");

  otpStore.set(email.toLowerCase(), {
    otpHash,
    expiresAt: Date.now() + OTP_EXPIRY,
    attempts: 0,
  });

  return otp;
};

export const verifyOTP = (email, otp) => {
  const key = email.toLowerCase();
  const storedData = otpStore.get(key);

  if (!storedData) {
    return false;
  }

  if (Date.now() > storedData.expiresAt) {
    otpStore.delete(key);
    return false;
  }

  if (storedData.attempts >= 5) {
    otpStore.delete(key);
    return false;
  }

  const otpHash = crypto
    .createHash("sha256")
    .update(otp)
    .digest("hex");

  storedData.attempts += 1;

  if (storedData.otpHash !== otpHash) {
    return false;
  }

  otpStore.delete(key);

  return true;
};
