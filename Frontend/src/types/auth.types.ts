export interface ForgotPasswordResponse {
  message: string
}

export interface LoginPayload {
  email: string
  password: string
}


export interface LoginResponse {
  message: string
  accessToken: string
  refreshToken: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface RegisterResponse {
  message: string
}


export interface ResetPasswordPayload {
  token: string
  password: string
}


export interface ResetPasswordResponse {
  message: string
}

export interface ProfileResponse {
  id: string
  email: string
}

export type UploadResponse = {
  fileUrl?: string;
  url?: string;
  extractedText?: string;
};

export type GetAllChatsResponse = {
success: boolean;
}

export type GetChatByIdResponse = {
  success: boolean;
}


export type ChatResponse = {
  success: boolean;
  message?: string;
  data?: unknown;
};
