import { Link } from "react-router-dom";
import { Plane, MapPin, Phone, Mail } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
export function SiteHeader() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo">
          <Plane size={22} /> IceTeaJourney
        </Link>
        <nav className="nav">
          <a href="/#home">Trang chủ</a>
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
  );
}

export function SiteFooter() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__grid">
        <div>
          <h4>IceTeaJourney</h4>
          <p>
            Nền tảng đặt vé máy bay trực tuyến giúp bạn tìm và đặt chuyến bay
            phù hợp, nhanh chóng và tiện lợi.
          </p>
        </div>
        <div>
          <h4>Liên kết nhanh</h4>
          <a href="/#home">Trang chủ</a>
          <a href="/#search">Đặt vé</a>
          <a href="/#reviews">Đánh giá</a>
          <a href="/#blog">Blog</a>
        </div>
        <div>
          <h4>Hỗ trợ</h4>
          <p>
            <MapPin size={14} /> Học viện Công nghệ Bưu chính Viễn thông, Hà
            Đông, Hà Nội
          </p>
          <p>
            <Phone size={14} /> 1900 1234
          </p>
          <p>
            <Mail size={14} /> support@iceteajourney.com
          </p>
        </div>
      </div>
      <p className="footer__bottom">
        © 2026 IceTeaJourney · Dự án website đặt vé máy bay
      </p>
    </footer>
  );
}
