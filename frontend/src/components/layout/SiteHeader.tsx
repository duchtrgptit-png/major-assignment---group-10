
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Plane,
  UserRound,
  Ticket,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import { useAuthStore } from "../../stores/auth.store";

export default function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { isAuthenticated, logout, user } = useAuthStore();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const onSearch =
    pathname.startsWith("/search") ||
    pathname.startsWith("/booking");

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsMobileNavOpen(false);
  };

  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileNavOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    closeMenus();
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo" onClick={closeMenus}>
          <Plane size={22} />
          IceTeaJourney
        </Link>

        <nav
          className={`nav ${isMobileNavOpen ? "nav--open" : ""}`}
          aria-label="Điều hướng chính"
        >
          <a href="/#home" onClick={closeMenus}>
            Trang chủ
          </a>

          <a
            href="/#search"
            aria-current={onSearch ? "page" : undefined}
            onClick={closeMenus}
          >
            Đặt vé
          </a>

          <a href="/#reviews" onClick={closeMenus}>
            Đánh giá
          </a>

          <a href="/#blog" onClick={closeMenus}>
            Blog
          </a>

          <a href="/#contact" onClick={closeMenus}>
            Liên hệ
          </a>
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
                <span>Tài khoản</span>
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
                    onClick={closeMenus}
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
            <Link
              to="/login"
              className="btn btn--outline header__auth"
              onClick={closeMenus}
            >
              Đăng ký | Đăng nhập
            </Link>
          )}

          <button
            type="button"
            className="header__mobile-toggle"
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            aria-label={
              isMobileNavOpen ? "Đóng menu" : "Mở menu"
            }
            aria-expanded={isMobileNavOpen}
          >
            {isMobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
