import "./home.css";
import "./theme.css";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Plane, Tag } from "lucide-react";
import { POSTS, type Block, type Post } from "../data/posts";
import ThemeToggle from "../components/layout/ThemeToggle";

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case "lead":
      return (
        <p
          key={index}
          className="lead"
          style={{
            fontSize: "1.1rem",
            fontWeight: 500,
            marginBottom: "20px",
          }}
        >
          {block.text}
        </p>
      );

    case "h2":
      return (
        <h2
          key={index}
          style={{
            fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)",
            marginTop: "28px",
            marginBottom: "12px",
          }}
        >
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3
          key={index}
          style={{
            fontSize: "1.15rem",
            marginTop: "20px",
            marginBottom: "10px",
          }}
        >
          {block.text}
        </h3>
      );

    case "p":
      return (
        <p
          key={index}
          style={{
            color: "var(--muted)",
            marginBottom: "14px",
          }}
        >
          {block.text}
        </p>
      );

    case "ul":
      return (
        <ul
          key={index}
          style={{
            paddingLeft: "22px",
            marginBottom: "18px",
            display: "grid",
            gap: "8px",
            color: "var(--muted)",
          }}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              {item.label && (
                <strong style={{ color: "var(--text)", marginRight: "6px" }}>
                  {item.label}
                </strong>
              )}
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      );

    case "figure":
      return (
        <figure
          key={index}
          style={{
            margin: "22px 0",
          }}
        >
          <img
            src={block.src}
            alt={block.alt}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
          {block.caption && (
            <figcaption
              style={{
                marginTop: "8px",
                fontSize: "0.85rem",
                color: "var(--muted)",
                textAlign: "center",
              }}
            >
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "callout":
      return (
        <div
          key={index}
          className="article-callout"
          style={{
            margin: "22px 0",
            padding: "18px 20px",
            borderRadius: "12px",
            borderLeft: "4px solid var(--primary)",
            background: "#eaf4fd",
          }}
        >
          <strong
            style={{
              display: "block",
              marginBottom: "6px",
              color: "var(--primary-dark)",
            }}
          >
            {block.title}
          </strong>
          <p style={{ margin: 0, color: "var(--text)", fontSize: "0.95rem" }}>
            {block.text}
          </p>
        </div>
      );

    case "quote":
      return (
        <blockquote
          key={index}
          style={{
            margin: "24px 0 8px",
            padding: "16px 20px",
            borderLeft: "3px solid var(--gold)",
            fontStyle: "italic",
            color: "var(--text)",
          }}
        >
          “{block.text}”
        </blockquote>
      );

    default:
      return null;
  }
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post: Post = POSTS.find((item) => item.slug === slug) ?? POSTS[0];
  const relatedPosts = POSTS.filter((item) => item.slug !== post.slug);

  return (
    <div className="ice-home article">
      <header className="header">
        <div className="header__inner">
          <Link to="/" className="logo">
            <Plane size={22} /> IceTeaJourney
          </Link>
          <nav className="nav">
            <Link to="/">Trang chủ</Link>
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

      <main className="section container" style={{ maxWidth: "860px" }}>
        <Link to="/#blog" className="link" style={{ marginBottom: "20px" }}>
          <ArrowLeft size={16} /> Quay lại trang chủ
        </Link>

        <article className="card" style={{ padding: "32px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "14px",
              fontSize: "0.85rem",
              color: "var(--muted)",
              marginBottom: "14px",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                color: "var(--primary)",
                fontWeight: 600,
              }}
            >
              <Tag size={14} /> {post.tag}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Calendar size={14} /> {post.date}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <Clock size={14} /> {post.readTime}
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)",
              marginBottom: "22px",
            }}
          >
            {post.title}
          </h1>

          <img
            src={post.heroImage || post.thumbnail}
            alt={post.title}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "24px",
            }}
          />

          <div>{post.blocks.map((block, idx) => renderBlock(block, idx))}</div>
        </article>

        <section style={{ marginTop: "48px" }}>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "20px" }}>
            Bài viết khác
          </h2>
          <div className="grid">
            {relatedPosts.map((item) => (
              <article className="card post" key={item.slug}>
                <img src={item.thumbnail} alt={item.shortTitle} />
                <div className="post__body">
                  <time>{item.date}</time>
                  <h3>{item.shortTitle}</h3>
                  <p>{item.excerpt}</p>
                  <Link to={`/blog/${item.slug}`} className="link">
                    Đọc thêm{" "}
                    <ArrowLeft
                      size={14}
                      style={{ transform: "rotate(180deg)" }}
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
