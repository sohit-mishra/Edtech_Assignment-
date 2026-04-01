import express from "express";
import {
  register,
  login,
  forgetPassword,
  refreshToken,
  resetPassword,
} from "@/controllers/auth.controller";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", resetPassword);
router.post("/refresh-token", refreshToken);


export default router;