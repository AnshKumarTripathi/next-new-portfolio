"use client";

import { memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Explain from "@/components/Explain";

function ExperienceCard({ experience, chapter = 1, label = "EXPERIENCE" }) {
  const { role, company, period, highlights, link } = experience;
  const chapterLabel = `EP.${String(chapter).padStart(2, "0")}`;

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
          {label}
        </span>
      </div>

      <div
        className="exp-card-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "1rem",
          padding: "1.15rem 1.25rem",
        }}
      >
        <div
          className="exp-period-rail"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontFamily: "var(--font-archivo-black), sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            borderRight: "3px solid var(--border)",
            paddingRight: "0.65rem",
            color: "var(--muted-foreground)",
            whiteSpace: "nowrap",
          }}
        >
          {period}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
            minWidth: 0,
          }}
        >
          <h3
            className="font-display"
            style={{
              fontSize: "clamp(1.15rem, 2.5vw, 1.45rem)",
              color: "var(--foreground)",
              margin: 0,
              lineHeight: 1.15,
              transform: "rotate(-0.5deg)",
              transformOrigin: "left center",
            }}
          >
            <Explain text={role} />
          </h3>

          <p
            style={{
              margin: 0,
              fontSize: "0.8rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.04em",
              color: "var(--muted-foreground)",
              borderLeft: "3px solid var(--border)",
              paddingLeft: "0.65rem",
            }}
          >
            <Explain text={company} />
          </p>

          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.55rem",
            }}
          >
            {highlights.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2rem 1fr",
                  gap: "0.65rem",
                  fontSize: "0.875rem",
                  lineHeight: 1.55,
                  color: "var(--foreground)",
                }}
              >
                <span
                  className="font-display"
                  style={{ fontSize: "0.7rem", opacity: 0.55 }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <Explain text={item} />
                </span>
              </li>
            ))}
          </ul>

          {link && (
            <Link
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="ink-stamp"
              style={{ alignSelf: "flex-start" }}
            >
              {link.label}
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default memo(ExperienceCard);
