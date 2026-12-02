
import api from "./api";

export interface User {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: "admin" | "user";
  createdAt?: string;
}

interface UserResponse {
  success: boolean;
  count?: number;
  message?: string;
  data: User | User[];
}

// Lấy danh sách người dùng
export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<UserResponse>("/users");
  return response.data.data as User[];
};

// Lấy thông tin một người dùng
export const getUserById = async (id: string): Promise<User> => {
  const response = await api.get<UserResponse>(`/users/${id}`);
  return response.data.data as User;
};

// Cập nhật người dùng
export const updateUser = async (
  id: string,
  data: Partial<Pick<User, "fullName" | "email" | "phone" | "role">>
): Promise<User> => {
  const response = await api.put<UserResponse>(`/users/${id}`, data);
  return response.data.data as User;
};

// Xóa người dùng
export const deleteUser = async (id: string): Promise<void> => {
  await api.delete(`/users/${id}`);
};
