import { create } from "zustand";
import {
  login as loginAPI,
  getMe,
  type User,
} from "../services/auth.service";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  initializeAuth: () => Promise<void>;
}

const getSavedUser = (): User | null => {
  const savedUser = localStorage.getItem("user");

  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser) as User;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  user: getSavedUser(),
  token: localStorage.getItem("token"),
  isAuthenticated: !!localStorage.getItem("token"),
  isInitialized: false,

  // Đăng nhập
  login: async (email, password) => {
    const response = await loginAPI(email, password);

    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));

    set({
      user: response.user,
      token: response.token,
      isAuthenticated: true,
    });
  },

  // Đăng xuất
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
  // Kiểm tra và khôi phục phiên đăng nhập
  initializeAuth: async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isInitialized: true,
      });
      return;
    }

    try {
      const response = await getMe();

      localStorage.setItem("user", JSON.stringify(response.user));

      set({
        user: response.user,
        token,
        isAuthenticated: true,
        isInitialized: true,
      });
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isInitialized: true,
      });
    }
  },
}));
