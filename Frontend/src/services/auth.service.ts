import { apiClient } from "@/api/api"
import {
  ForgotPasswordResponse,
  GetAllChatsResponse,
  GetChatByIdResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  UploadResponse,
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


export const uploadFile = async (formData: FormData): Promise<UploadResponse> => {
  return apiClient("/upload/file", {
    method: "POST",
    body: formData,
    withAuth: true,
  });
};


export const createChat = async (formData: FormData): Promise<UploadResponse> => {
  return apiClient("/chat/", {
    method: "POST",
    body: formData,
    withAuth: true,
  });
};

export const getAllChat = async (): Promise<GetAllChatsResponse> => {
  return apiClient("/chat", {
    method: "GET",
    withAuth: true,
  });
};

export const getChatById = async (
  id: string
): Promise<GetChatByIdResponse> => {
  return apiClient(`/chat/${id}`, {
    method: "GET",
    withAuth: true,
  });
};