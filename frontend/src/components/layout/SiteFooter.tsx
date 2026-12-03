import { MapPin, Phone, Mail } from "lucide-react";

/** Footer dùng chung. Dùng class của home.css nên phải đặt bên trong <div className="ice-home">. */
export default function SiteFooter() {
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
