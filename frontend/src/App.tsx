import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";

import FlightList from "./pages/flights/FlightList";
import AirlineList from "./pages/airlines/AirlineList";
import AircraftList from "./pages/aircrafts/AircraftList";
import AirportList from "./pages/airports/AirportList";
import Login from "./pages/auth/Login";
import UserList from "./pages/users/UserList";
import Dashboard from "./pages/dashboard/Dashboard";
import BookingList from "./pages/bookings/BookingList";
import TicketList from "./pages/tickets/TicketList";

import { useAuthStore } from "./stores/auth.store";
import Register from "./pages/auth/Register";

// Kiểm tra quyền Admin
function RequireAdmin({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Đang kiểm tra đăng nhập...</p>
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Trang đăng nhập */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Trang không có quyền truy cập */}
        <Route
          path="/unauthorized"
          element={
            <div className="flex min-h-screen items-center justify-center">
              <div className="text-center">
                <h1 className="text-3xl font-bold text-red-500">
                  403 - Forbidden
                </h1>
                <p className="mt-2 text-gray-600">
                  Bạn không có quyền truy cập trang quản trị.
                </p>
              </div>
            </div>
          }
        />

        {/* Trang quản lý chuyến bay */}
        <Route
          path="/flights"
          element={
            <RequireAdmin>
              <AdminLayout>
                <FlightList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý Ticket */}
        <Route
          path="/tickets"
          element={
            <RequireAdmin>
              <AdminLayout>
                <TicketList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Trang Dashboard */}
        <Route
          path="/dashboard"
          element={
            <RequireAdmin>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý hãng hàng không */}
        <Route
          path="/airlines"
          element={
            <RequireAdmin>
              <AdminLayout>
                <AirlineList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý máy bay */}
        <Route
          path="/aircrafts"
          element={
            <RequireAdmin>
              <AdminLayout>
                <AircraftList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý sân bay */}
        <Route
          path="/airports"
          element={
            <RequireAdmin>
              <AdminLayout>
                <AirportList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý người dùng */}
        <Route
          path="/users"
          element={
            <RequireAdmin>
              <AdminLayout>
                <UserList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Quản lý Booking */}
        <Route
          path="/bookings"
          element={
            <RequireAdmin>
              <AdminLayout>
                <BookingList />
              </AdminLayout>
            </RequireAdmin>
          }
        />

        {/* Trang mặc định */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
