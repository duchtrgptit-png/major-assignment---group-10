
import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu } from "lucide-react";

import AdminSidebar from "../components/layout/AdminSidebar";
import { useAuthStore } from "../stores/auth.store";

interface AdminLayoutProps {
  children: ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const avatarLetter = user?.fullName?.charAt(0).toUpperCase() || "A";

  // Đóng menu khi chuyển trang
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  // Khóa cuộn trang khi mở menu trên điện thoại
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  // Đăng xuất
  const handleLogout = () => {
    setIsSidebarOpen(false);
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen overflow-x-hidden bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:h-20 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {/* Nút mở Sidebar trên điện thoại */}
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 lg:hidden"
              aria-label="Mở menu quản trị"
              aria-expanded={isSidebarOpen}
            >
              <Menu size={24} />
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-base font-semibold text-gray-900 sm:text-lg">
                Admin Dashboard
              </h2>

              <p className="hidden text-xs text-gray-500 sm:block">
                Airline Booking Management System
              </p>
            </div>
          </div>

          {/* Thông tin Admin */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2c94e9] text-sm font-bold text-white sm:h-10 sm:w-10">
                {avatarLetter}
              </div>

              <div className="hidden sm:block">
                <p className="max-w-[150px] truncate text-sm font-semibold text-gray-900">
                  {user?.fullName || "Administrator"}
                </p>

                <p className="text-xs text-gray-500">
                  System Admin
                </p>
              </div>
            </div>

            {/* Đăng xuất */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 sm:px-3"
              aria-label="Đăng xuất"
              title="Đăng xuất"
            >
              <LogOut size={17} />
              <span className="hidden sm:inline">Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-w-0 flex-1 overflow-x-hidden p-3 sm:p-5 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
