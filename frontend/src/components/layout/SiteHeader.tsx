
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Plane,
  UserRound,
  Ticket,
  LogOut,
  ChevronDown,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import { useAuthStore } from "../../stores/auth.store";

/** Header dùng chung. */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, logout, user } = useAuthStore();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const onSearch =
    pathname.startsWith("/search") ||
    pathname.startsWith("/booking");

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo">
          <Plane size={22} /> IceTeaJourney
        </Link>

        <nav className="nav" aria-label="Điều hướng chính">
          <a href="/#home">Trang chủ</a>

          <a
            href="/#search"
            aria-current={onSearch ? "page" : undefined}
          >
            Đặt vé
          </a>

          <a href="/#reviews">Đánh giá</a>
          <a href="/#blog">Blog</a>
          <a href="/#contact">Liên hệ</a>
        </nav>

        <div className="header__actions">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="account-menu">
              <button
                type="button"
                className="btn btn--outline account-menu__trigger"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
              >
                <UserRound size={17} />
                Tài khoản
                <ChevronDown size={16} />
              </button>

              {isMenuOpen && (
                <div className="account-menu__dropdown">
                  <div className="account-menu__heading">
                    <div className="account-menu__avatar">
                      <UserRound size={20} />
                    </div>

                    <div className="account-menu__user-info">
                      <span className="account-menu__name">
                        {user?.fullName || "Người dùng"}
                      </span>

                      <span className="account-menu__email">
                        {user?.email || ""}
                      </span>
                    </div>
                  </div>

                  <div className="account-menu__divider" />

                  <Link
                    to="/my-tickets"
                    className="account-menu__item"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Ticket size={18} />
                    Xem vé đã mua
                  </Link>

                  <button
                    type="button"
                    className="account-menu__item account-menu__logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={18} />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn--outline">
              Đăng ký | Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
