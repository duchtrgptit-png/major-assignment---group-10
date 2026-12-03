import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Lightbulb,
  User,
} from "lucide-react";
import { POSTS } from "../data/posts";
import type { Block } from "../data/posts";
import { SiteFooter, SiteHeader } from "../components/layout/SiteChrome";
import "./home.css";
import "./theme.css";
import "./blog.css";

const FALLBACK_THUMBS: Record<string, string> = {
  "cach-tim-ve-may-bay-gia-re": "/images/blog1.jpg",
  "huong-dan-check-in-tai-san-bay": "/images/blog 2.jpg",
  "diem-den-du-lich-noi-bat-2026": "/images/blog 3.jpg",
};

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "lead":
      return (
        <p key={i} className="lead">
          {b.text}
        </p>
      );
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "p":
      return <p key={i}>{b.text}</p>;
    case "quote":
      return (
        <p key={i} className="article-quote">
          {b.text}
        </p>
      );
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((it, j) => (
            <li key={j}>
              {it.label && <strong>{it.label} </strong>}
              {it.text}
            </li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure key={i}>
          <img src={b.src} alt={b.alt} loading="lazy" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case "callout":
      return (
        <div key={i} className="article-callout">
          <h3>
            <Lightbulb size={20} /> {b.title}
          </h3>
          <p>{b.text}</p>
        </div>
      );
  }
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) document.title = `${post.shortTitle} | IceTeaJourney`;
  }, [post]);

  if (!post) {
    return (
      <div className="ice-home">
        <SiteHeader />
        <main className="article">
          <h2>Không tìm thấy bài viết</h2>
          <p>
            <Link to="/" className="link">
              <ArrowLeft size={16} /> Về trang chủ
            </Link>
          </p>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const related = POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="ice-home">
      <SiteHeader />

      <section
        className="article-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.6)), url(${post.heroImage})`,
        }}
      >
        <div className="article-hero__inner">
          <span className="article-tag">{post.tag}</span>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <span>
              <Calendar size={15} /> {post.date}
            </span>
            <span>
              <User size={15} /> IceTeaJourney
            </span>
            <span>
              <Clock size={15} /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <article className="article">
        <Link to="/#blog" className="article__back">
          <ArrowLeft size={16} /> Quay lại Blog
        </Link>
        {post.blocks.map(renderBlock)}
      </article>

      <section className="article-cta">
        <h2>Sẵn sàng cho chuyến đi tiếp theo?</h2>
        <p>
          Tìm và so sánh các chuyến bay giá tốt chỉ trong vài giây cùng
          IceTeaJourney.
        </p>
        <a href="/#search" className="btn btn--primary btn--lg">
          Đặt vé ngay
        </a>
      </section>

      <section className="section container">
        <h2 className="section__title">Bài viết liên quan</h2>
        <div className="grid">
          {related.map((p) => (
            <article className="card post" key={p.slug}>
              <img
                src={FALLBACK_THUMBS[p.slug] ?? p.thumbnail}
                alt={p.shortTitle}
              />
              <div className="post__body">
                <time>{p.date}</time>
                <h3>{p.shortTitle}</h3>
                <Link to={`/blog/${p.slug}`} className="link">
                  Đọc thêm <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
