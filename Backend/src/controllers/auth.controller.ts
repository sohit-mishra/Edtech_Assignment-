import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";
import User from "@/models/user.model";
import { env } from "@/config/env";
import { Request, Response } from "express";
import {
  SendForgetPasswordemail,
  AccountSuccessfullyCreate,
} from "@/services/email";
import { SignOptions } from "jsonwebtoken";


const generateAccessToken = (user: any) => {
  return jwt.sign({ id: user._id }, env.JWT_ACCESS_SECRET as string, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
  });
};

const generateRefreshToken = (user: any) => {
  return jwt.sign({ id: user._id }, env.JWT_REFRESH_SECRET as string, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"],
  });
};


export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      name,
    });

    const checkemail = await AccountSuccessfullyCreate(email, name);

    if (checkemail) {
      console.log("checkemail")
    } else {
      console.log("not checkemail")
    }

    res.status(201).json({
      message: "User registered successfully"
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
 
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }


    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};


export const forgetPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const resetToken = jwt.sign(
      { id: user._id },
      env.JWT_ACCESS_SECRET,
      { expiresIn: "10m" }
    );

    await SendForgetPasswordemail(email, resetToken);

    res.status(200).json({
      message: "Reset email sent",
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { token, password } = req.body;

    const decoded = jwt.verify(
      token,
      env.JWT_ACCESS_SECRET
    ) as JwtPayload;

    if (!decoded?.id) {
      return res.status(400).json({ message: "Invalid token" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.findByIdAndUpdate(decoded.id, {
      password: hashedPassword,
    });

    res.status(200).json({ message: "Password reset successful" });
  } catch (error: any) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};


export const refreshToken = async (req: Request, res: Response) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(
      token,
      env.JWT_REFRESH_SECRET
    ) as JwtPayload;

    if (!decoded?.id) {
      return res.status(403).json({ message: "Invalid token" });
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const newAccessToken = generateAccessToken(user);

    res.status(200).json({
      accessToken: newAccessToken,
    });
  } catch (error: any) {
    res.status(403).json({ message: "Invalid refresh token" });
  }
};