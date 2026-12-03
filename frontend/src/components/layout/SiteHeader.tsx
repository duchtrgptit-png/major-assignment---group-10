import { Link, useLocation } from "react-router-dom";
import { Plane } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

/** Header dùng chung. Dùng class của home.css nên phải đặt bên trong <div className="ice-home">. */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const onSearch =
    pathname.startsWith("/search") || pathname.startsWith("/booking");

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo">
          <Plane size={22} /> IceTeaJourney
        </Link>
        <nav className="nav" aria-label="Điều hướng chính">
          <a href="/#home">Trang chủ</a>
          <a href="/#search" aria-current={onSearch ? "page" : undefined}>
            Đặt vé
          </a>
          <a href="/#reviews">Đánh giá</a>
          <a href="/#blog">Blog</a>
          <a href="/#contact">Liên hệ</a>
        </nav>
        <div className="header__actions">
          <ThemeToggle />
          <a href="/login" className="btn btn--outline">
            Đăng ký | Đăng nhập
          </a>
        </div>
      </div>
    </header>
  );
}
