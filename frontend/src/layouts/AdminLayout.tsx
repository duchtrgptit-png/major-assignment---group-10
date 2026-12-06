
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import AdminSidebar from "../components/layout/AdminSidebar";
import { useAuthStore } from "../stores/auth.store";

interface AdminLayoutProps {
  children: ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();

  // Lấy thông tin Admin đang đăng nhập
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // Lấy chữ cái đầu của tên Admin
  const avatarLetter = user?.fullName?.charAt(0).toUpperCase() || "A";

  // Xử lý đăng xuất
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b bg-white px-6 md:px-8">
          <div>
            <h2 className="font-semibold text-gray-900">
              Admin Dashboard
            </h2>

            <p className="text-xs text-gray-500">
              Airline Booking Management System
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Thông tin Admin */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c94e9] font-bold text-white">
                {avatarLetter}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-gray-900">
                  {user?.fullName || "Administrator"}
                </p>

                <p className="text-xs text-gray-500">
                  System Admin
                </p>
              </div>
            </div>

            {/* Nút đăng xuất */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
