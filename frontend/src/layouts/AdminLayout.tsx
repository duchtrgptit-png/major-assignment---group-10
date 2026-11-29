
import type { ReactNode } from "react";
import AdminSidebar from "../components/layout/AdminSidebar";

interface AdminLayoutProps {
  children: ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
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

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c94e9] font-bold text-white">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">
                Administrator
              </p>
              <p className="text-xs text-gray-500">
                System Admin
              </p>
            </div>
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
