import "./theme.css";
import "./home.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plane,
  Zap,
  Ticket,
  Clock,
  Star,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import ThemeToggle from "../components/layout/ThemeToggle";

export type TicketClass = "economy" | "business";

export interface SearchParams {
  from: string;
  to: string;
  date: string;
  ticketClass: TicketClass;
}

const AIRPORTS = [
  "Hồ Chí Minh (SGN)",
  "Hà Nội (HAN)",
  "Đà Nẵng (DAD)",
  "Phú Quốc (PQC)",
  "Nha Trang (CXR)",
];

const FEATURES = [
  {
    icon: Zap,
    title: "Đặt vé nhanh chóng, dễ dàng",
    text: "Hệ thống tìm kiếm thông minh giúp bạn tìm và đặt vé máy bay chỉ trong vài bước đơn giản.",
  },
  {
    icon: Ticket,
    title: "Nhiều lựa chọn chuyến bay",
    text: "Kết nối nhiều hãng hàng không để bạn dễ dàng so sánh và chọn chuyến bay phù hợp nhất.",
  },
  {
    icon: Clock,
    title: "Tiết kiệm thời gian",
    text: "Chỉ cần vài thao tác đơn giản là bạn có thể tìm kiếm và đặt chuyến bay phù hợp.",
  },
];

const REVIEWS = [
  {
    name: "Nguyễn Duy Cường",
    avatar: "/images/cuong.jpg",
    text: "Lần đầu tôi đặt vé máy bay trực tuyến và trải nghiệm rất tốt. Tìm chuyến bay nhanh, thông tin đầy đủ và dễ so sánh giữa các hãng.",
  },
  {
    name: "Hoàng Trung Đức",
    avatar: "/images/duc.jpg",
    text: "Giao diện dễ sử dụng, chỉ cần nhập điểm đi, điểm đến và ngày bay là xem được nhiều chuyến. Giá vé hiển thị rõ ràng.",
  },
  {
    name: "Lưu Khả Linh",
    avatar: "/images/linh.jpg",
    text: "Chỉ trong vài phút tôi đã đặt xong vé cho chuyến công tác. Thông tin chuyến bay chi tiết và rất dễ hiểu.",
  },
];

export const HOME_POSTS = [
  {
    slug: "cach-tim-ve-may-bay-gia-re",
    image: "/images/blog1.jpg",
    date: "15/03/2026",
    title: "Cách tìm vé máy bay giá rẻ",
    excerpt:
      "Đặt vé sớm, so sánh nhiều chuyến bay và tránh khung giờ cao điểm sẽ giúp bạn tiết kiệm đáng kể.",
  },
  {
    slug: "huong-dan-check-in-tai-san-bay",
    image: "/images/blog 2.jpg",
    date: "10/03/2026",
    title: "Hướng dẫn check-in tại sân bay",
    excerpt:
      "Hiểu rõ quy trình check-in giúp bạn tiết kiệm thời gian và tránh rắc rối trước khi lên máy bay.",
  },
  {
    slug: "diem-den-du-lich-noi-bat-2026",
    image: "/images/blog 3.jpg",
    date: "05/03/2026",
    title: "Những điểm đến nổi bật năm 2026",
    excerpt:
      "Khám phá những điểm đến được nhiều du khách chọn và tìm chuyến bay phù hợp cho hành trình của bạn.",
  },
];

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#home" className="logo">
          <Plane size={22} /> IceTeaJourney
        </a>
        <nav className="nav">
          <a href="#home">Trang chủ</a>
          <a href="#search">Đặt vé</a>
          <a href="#reviews">Đánh giá</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Liên hệ</a>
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

function SearchCard({ onSearch }: { onSearch: (p: SearchParams) => void }) {
  const [params, setParams] = useState<SearchParams>({
    from: "",
    to: "",
    date: "",
    ticketClass: "economy",
  });
  const set = <K extends keyof SearchParams>(key: K, value: SearchParams[K]) =>
    setParams((p) => ({ ...p, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(params);
  };

  return (
    <form id="search" className="search" onSubmit={submit}>
      <div className="search__tabs" role="radiogroup" aria-label="Hạng vé">
        {(["economy", "business"] as const).map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={params.ticketClass === c}
            className={params.ticketClass === c ? "tab tab--active" : "tab"}
            onClick={() => set("ticketClass", c)}
          >
            {c === "economy" ? "Phổ thông" : "Thương gia"}
          </button>
        ))}
      </div>
      <div className="search__grid">
        <label className="field">
          Từ
          <input
            list="airports"
            value={params.from}
            onChange={(e) => set("from", e.target.value)}
            placeholder="Hồ Chí Minh (SGN)"
            required
          />
        </label>
        <label className="field">
          Đến
          <input
            list="airports"
            value={params.to}
            onChange={(e) => set("to", e.target.value)}
            placeholder="Hà Nội (HAN)"
            required
          />
        </label>
        <label className="field">
          Ngày đi
          <input
            type="date"
            value={params.date}
            onChange={(e) => set("date", e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn btn--primary btn--lg">
          Tìm chuyến bay
        </button>
      </div>
      <datalist id="airports">
        {AIRPORTS.map((a) => (
          <option key={a} value={a} />
        ))}
      </datalist>
    </form>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  // Chuyển sang trang kết quả tìm kiếm chuyến bay (/search)
  const handleSearch = (p: SearchParams) =>
    navigate(
      `/search?from=${encodeURIComponent(p.from)}&to=${encodeURIComponent(p.to)}&date=${p.date}&pax=1&class=${p.ticketClass}`,
    );

  return (
    <div className="ice-home">
      <Header />

      <section className="hero" id="home">
        <div className="hero__inner">
          <h1>
            Hành trình của bạn, <br />
            khởi đầu từ đây
          </h1>
          <p>
            Tìm và đặt chuyến bay dễ dàng, để bạn khám phá thế giới theo cách
            riêng.
          </p>
        </div>
      </section>

      <div className="container search-wrap">
        <SearchCard onSearch={handleSearch} />
      </div>

      <section className="section container">
        <h2 className="section__title">Lý do bạn nên chọn chúng tôi</h2>
        <div className="grid">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <article className="card feature" key={title}>
              <span className="feature__icon">
                <Icon size={26} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tint" id="reviews">
        <div className="container">
          <h2 className="section__title">Khách hàng nói gì về chúng tôi</h2>
          <div className="grid">
            {REVIEWS.map((r) => (
              <article className="card review" key={r.name}>
                <div className="stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p>“{r.text}”</p>
                <div className="review__author">
                  <img src={r.avatar} alt={r.name} />
                  <strong>{r.name}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="blog">
        <h2 className="section__title">
          Tin tức & cập nhật du lịch hàng không
        </h2>
        <div className="grid">
          {HOME_POSTS.map((p) => (
            <article className="card post" key={p.title}>
              <img src={p.image} alt={p.title} />
              <div className="post__body">
                <time>{p.date}</time>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <Link to={`/blog/${p.slug}`} className="link">
                  Đọc thêm <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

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
            <a href="#home">Trang chủ</a>
            <a href="#search">Đặt vé</a>
            <a href="#reviews">Đánh giá</a>
            <a href="#blog">Blog</a>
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
    </div>
  );
}
