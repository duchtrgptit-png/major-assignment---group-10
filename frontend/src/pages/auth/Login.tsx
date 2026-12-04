
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Plane, Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "../../stores/auth.store";

interface LoginLocationState {
  from?: string;
  bookingDraft?: {
    pax: Array<{
      fullName: string;
      dateOfBirth: string;
      passportNumber: string;
      ticketClass: "economy" | "business";
    }>;
    method: string;
    step: number;
  };
}

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email.trim(), password);

      const user = useAuthStore.getState().user;
      const state = location.state as LoginLocationState | null;

      if (user?.role === "admin") {
        // Admin luôn vào khu vực quản trị
        navigate("/dashboard", { replace: true });
      } else if (user?.role === "user") {
        // Chỉ cho Customer quay lại đường dẫn Booking nội bộ
        const from = state?.from;

        if (typeof from === "string" && from.startsWith("/booking/")) {
          navigate(from, {
            replace: true,
            state: {
              bookingDraft: state?.bookingDraft,
            },
          });
        } else {
          navigate("/", { replace: true });
        }
      } else {
        throw new Error("Không xác định được quyền tài khoản.");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Đăng nhập thất bại. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
            <Plane size={32} className="text-[#2c94e9]" />
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            Airline Booking System
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Đăng nhập vào hệ thống
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email của bạn"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#2c94e9] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Mật khẩu
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none transition focus:border-[#2c94e9] focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#2c94e9] py-3 font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        {/* Đăng ký tài khoản mới */}
        <p className="mt-5 text-center text-sm text-gray-600">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#2c94e9] hover:text-blue-700 hover:underline"
          >
            Đăng ký ngay
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-gray-400">
          Airline Booking System © 2026
        </p>
      </div>
    </div>
  );
};

export default Login;
