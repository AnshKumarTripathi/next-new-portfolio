import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import { t } from "@/lib/copy";

export default function BlogSectionClient({ featuredBlogs }) {
  return (
    <section
      id="blog"
      className="w-full blog-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "4rem",
        paddingBottom: "4rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
        backgroundColor: "#ffffff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "54rem",
          marginLeft: "auto",
          marginRight: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "3rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
        }}
      >
        <header className="chapter-header">
          <span className="chapter-header-kicker">Chapter 2</span>
          <h2 className="chapter-header-title">Blog</h2>
          <div className="chapter-header-rule" />
          <p className="chapter-header-sub">
            {t("blog_subtitle")}
            {" · "}
            <Link
              href="https://personal-blog-next-sandy.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="ink-stamp"
              style={{ verticalAlign: "middle", marginLeft: "0.35rem" }}
            >
              {t("view_all")}
            </Link>
          </p>
        </header>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
          }}
        >
          {featuredBlogs.map((blog, index) => (
            <BlogCard key={index} blog={blog} chapter={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
