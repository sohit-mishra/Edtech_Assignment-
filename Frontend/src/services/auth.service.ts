import { apiClient } from "@/api/api"
import {
  ForgotPasswordResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  ProfileResponse,
} from "@/types/auth.types"

export const forgotPassword = async (
  email: string
): Promise<ForgotPasswordResponse> => {
  return apiClient("/auth/forget-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  })
}

export const resetPassword = async (
  data: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  return apiClient("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export const login = async (
  data: LoginPayload
): Promise<LoginResponse> => {
  return apiClient("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export const register = async (
  data: RegisterPayload
): Promise<RegisterResponse> => {
  return apiClient("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}


export const getProfile = async (): Promise<ProfileResponse> => {
  return apiClient("/auth/profile", {
    method: "GET",
    withAuth: true,
  })
}