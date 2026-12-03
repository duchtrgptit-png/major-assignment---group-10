
import api from "./api";

export interface User {
  _id?: string;
  id?: string;
  fullName: string;
  email: string;
  phone?: string;
  role: "user" | "admin";
}

interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

// Đăng nhập
export const login = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  });

  return response.data;
};

// Đăng ký
export const register = async (
  fullName: string,
  email: string,
  password: string,
  phone?: string
) => {
  const response = await api.post("/auth/register", {
    fullName,
    email,
    password,
    phone,
  });

  return response.data;
};

// Lấy thông tin người dùng hiện tại
export const getMe = async (): Promise<{ user: User }> => {
  const response = await api.get("/auth/me");

  return response.data;
};
