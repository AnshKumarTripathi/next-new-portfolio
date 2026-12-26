"use client";

import { memo, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Explain from "@/components/Explain";

function formatBlogDate(dateString) {
  if (!dateString || dateString === "Coming Soon") {
    return dateString;
  }

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    const day = date.getDate();
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  } catch {
    return dateString;
  }
}

function BlogCard({ blog, chapter = 1 }) {
  const { title, excerpt, date, link } = blog;
  const formattedDate = useMemo(() => formatBlogDate(date), [date]);
  const chapterLabel = `ENTRY.${String(chapter).padStart(2, "0")}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="project-chapter"
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "0.7rem 1rem",
          borderBottom: "3px solid var(--border)",
        }}
      >
        <span className="manga-panel-label">{chapterLabel}</span>
        <span className="page-mark" style={{ opacity: 0.7 }}>
          NOTE
        </span>
      </div>

      <div
        style={{
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.9rem",
        }}
      >
        {formattedDate && (
          <span
            style={{
              alignSelf: "flex-start",
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              border: "2px solid var(--border)",
              padding: "0.2rem 0.45rem",
              background: "var(--muted)",
            }}
          >
            {formattedDate}
          </span>
        )}

        <h3
          className="font-display"
          style={{
            fontSize: "clamp(1.2rem, 2.8vw, 1.55rem)",
            color: "var(--foreground)",
            margin: 0,
            lineHeight: 1.15,
            transform: "rotate(-0.5deg)",
            transformOrigin: "left center",
          }}
        >
          {title}
        </h3>

        <div
          style={{
            width: "3rem",
            height: "3px",
            background: "var(--foreground)",
          }}
        />

        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--muted-foreground)",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          <Explain text={excerpt} />
        </p>

        {link && (
          <div style={{ marginTop: "0.25rem" }}>
            <Link href={link} className="ink-stamp">
              Read More →
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default memo(BlogCard);
