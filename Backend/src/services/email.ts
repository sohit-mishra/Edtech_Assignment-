import nodemailer from "nodemailer";
import { env } from "@/config/env";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.EMAIL_USER,
    pass: env.EMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("Email server error:", error);
  } else {
    console.log("Email server is ready");
  }
});

export const SendForgetPasswordemail = async (
  email: string,
  resetToken: string
) => {
  try {
    const resetLink = `${env.CLIENT_URL}/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: `"Your App" <${env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Your Password",

      text: `Reset your password: ${resetLink}`, 

      html: `
        <h2>Password Reset</h2>
        <p>You requested to reset your password.</p>
        <a href="${resetLink}" target="_blank">Reset Password</a>
        <p>This link expires in 10 minutes.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return true;
  } catch (error) {
    console.error("Forget password email error:", error);
    return false;
  }
};

export const AccountSuccessfullyCreate = async (
  email: string,
  name: string
) => {
  try {
    const mailOptions = {
      from: `"Your App" <${env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome 🎉",

      text: `Welcome ${name}`,

      html: `
        <h2>Welcome ${name || "User"} 👋</h2>
        <p>Your account has been successfully created.</p>
        <p>We're excited to have you onboard 🚀</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return true;
  } catch (error) {
    console.error("Welcome email error:", error);
    return false;
  }
};