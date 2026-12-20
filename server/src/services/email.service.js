
import { transporter, senderEmail } from "../config/mailer.js";

export const sendOTPEmail = async (email, otp) => {
  try {
    const info = await transporter.sendMail({
      from: `"Code Studio" <${senderEmail}>`,
      to: email,
      subject: "Your Code Studio Verification Code",
      text: `Your Code Studio verification code is ${otp}. It expires in 5 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px;">
          <h2>Welcome to Code Studio!</h2>
          <p>Use the following OTP to verify your email address:</p>
          <h1 style="letter-spacing: 8px; color: #2563eb;">${otp}</h1>
          <p>This OTP expires in <strong>5 minutes</strong>.</p>
          <p>If you did not request this code, please ignore this email.</p>
          <hr />
          <p style="color: #777; font-size: 12px;">Code Studio</p>
        </div>
      `,
    });

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error("OTP email sending failed:", error.message);
    throw new Error("Unable to send verification email");
  }
};
