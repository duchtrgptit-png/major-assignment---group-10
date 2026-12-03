import { Plane } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { SiteFooter } from "./SiteChrome";
import "../../pages/theme.css";
import "../../pages/home.css";

// Chỉ bọc riêng header/footer trong .ice-home (CSS của trang chủ),
// để không ảnh hưởng style của trang booking và ticket.
export function PageHeader() {
  return (
    <div className="ice-home" style={{ minHeight: 0 }}>
      <header className="header">
        <div className="header__inner">
          <a href="/" className="logo">
            <Plane size={22} /> IceTeaJourney
          </a>
          <nav className="nav">
            <a href="/">Trang chủ</a>
            <a href="/#search">Đặt vé</a>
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
    </div>
  );
}

export function PageFooter() {
  return (
    <div className="ice-home" style={{ minHeight: 0 }}>
      <SiteFooter />
    </div>
  );
}
