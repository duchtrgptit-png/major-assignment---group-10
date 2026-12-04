
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MyTickets from "./pages/MyTickets";
import AdminLayout from "./layouts/AdminLayout";

import HomePage from "./pages/HomePage";
import BlogPostPage from "./pages/BlogPost";
import BookingPage from "./pages/BookingPage";
import TicketPage from "./pages/TicketPage";
import FlightSearchPage from "./pages/FlightSearchPage";

import FlightList from "./pages/flights/FlightList";
import AirlineList from "./pages/airlines/AirlineList";
import AircraftList from "./pages/aircrafts/AircraftList";
import AirportList from "./pages/airports/AirportList";
import UserList from "./pages/users/UserList";
import Dashboard from "./pages/dashboard/Dashboard";
import BookingList from "./pages/bookings/BookingList";
import TicketList from "./pages/tickets/TicketList";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import { useAuthStore } from "./stores/auth.store";

// Kiểm tra quyền Admin
function RequireAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isInitialized = useAuthStore(
    (state) => state.isInitialized,
  );

  // Chờ kiểm tra trạng thái đăng nhập
  if (!isInitialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">
          Đang kiểm tra đăng nhập...
        </p>
      </div>
    );
  }

  // Chưa đăng nhập
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Đã đăng nhập nhưng không phải Admin
  if (user.role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

function RequireUser({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  if (!isInitialized) {
    return <div>Đang kiểm tra đăng nhập...</div>;
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Layout dành riêng cho các trang Admin
function AdminPage({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RequireAdmin>
      <AdminLayout>{children}</AdminLayout>
    </RequireAdmin>
  );
}

function App() {
  const initializeAuth = useAuthStore(
    (state) => state.initializeAuth,
  );

  // Khôi phục trạng thái đăng nhập khi tải ứng dụng
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);
  

  return (
    <BrowserRouter>
      <Routes>
        {/* =========================
            TRANG CÔNG KHAI
        ========================== */}

        {/* Trang chủ */}
        <Route path="/" element={<HomePage />} />

        {/* Trang tìm kiếm chuyến bay */}
        <Route
          path="/search"
          element={<FlightSearchPage />}
        />

        {/* Trang bài viết */}
        <Route
          path="/blog/:slug"
          element={<BlogPostPage />}
        />

        {/* Trang đặt vé */}
        <Route
          path="/booking/:flightId"
          element={<BookingPage />}
        />

        {/* Trang nhận vé */}
        <Route
          path="/ticket/:bookingId"
          element={<TicketPage />}
        />

        <Route
          path="/my-tickets"
          element={
            <RequireUser>
              <MyTickets />
            </RequireUser>
          }
        />

        {/* =========================
            XÁC THỰC TÀI KHOẢN
        ========================== */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* =========================
            TRANG KHÔNG CÓ QUYỀN
        ========================== */}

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

                <a
                  href="/"
                  className="mt-4 inline-block text-blue-600 hover:underline"
                >
                  Quay về trang chủ
                </a>
              </div>
            </div>
          }
        />

        {/* =========================
            ADMIN DASHBOARD
        ========================== */}

        <Route
          path="/dashboard"
          element={
            <AdminPage>
              <Dashboard />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ CHUYẾN BAY
        ========================== */}

        <Route
          path="/flights"
          element={
            <AdminPage>
              <FlightList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ HÃNG HÀNG KHÔNG
        ========================== */}

        <Route
          path="/airlines"
          element={
            <AdminPage>
              <AirlineList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ MÁY BAY
        ========================== */}

        <Route
          path="/aircrafts"
          element={
            <AdminPage>
              <AircraftList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ SÂN BAY
        ========================== */}

        <Route
          path="/airports"
          element={
            <AdminPage>
              <AirportList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ NGƯỜI DÙNG
        ========================== */}

        <Route
          path="/users"
          element={
            <AdminPage>
              <UserList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ BOOKING
        ========================== */}

        <Route
          path="/bookings"
          element={
            <AdminPage>
              <BookingList />
            </AdminPage>
          }
        />

        {/* =========================
            QUẢN LÝ TICKET
        ========================== */}

        <Route
          path="/tickets"
          element={
            <AdminPage>
              <TicketList />
            </AdminPage>
          }
        />

        {/* =========================
            ROUTE KHÔNG TỒN TẠI
        ========================== */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
