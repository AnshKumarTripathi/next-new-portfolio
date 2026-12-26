"use client";

import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Explain from "@/components/Explain";
import { t } from "@/lib/copy";

function ProjectCard({ project, imageUrl, chapter = 1 }) {
  const { name, description, stack = [], github, demo, youtube } = project;
  const chapterLabel = `CH.${String(chapter).padStart(2, "0")}`;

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
          PROJECT
        </span>
      </div>

      <div
        className="project-chapter-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "1rem",
          padding: "1rem",
        }}
      >
        <div className="project-chapter-art" style={{ aspectRatio: "16 / 10" }}>
          <Image
            src={imageUrl}
            alt={`${name} project screenshot`}
            fill
            loading="lazy"
            style={{ objectFit: "cover", filter: "grayscale(100%)" }}
            sizes="(max-width: 768px) 100vw, 420px"
          />
          <span
            className="sfx-label"
            style={{
              position: "absolute",
              top: "0.75rem",
              left: "0.75rem",
              background: "var(--background)",
              border: "2px solid var(--border)",
              padding: "0.15rem 0.4rem",
              fontSize: "0.65rem",
              zIndex: 1,
            }}
          >
            ART
          </span>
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
              fontSize: "clamp(1.35rem, 3vw, 1.85rem)",
              color: "var(--foreground)",
              margin: 0,
              lineHeight: 1.05,
              transform: "rotate(-1deg)",
              transformOrigin: "left center",
            }}
          >
            {name}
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
              lineHeight: 1.55,
              margin: 0,
              flex: 1,
            }}
          >
            <Explain text={description} />
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {stack.map((tech, index) => (
              <span
                key={index}
                className="tech-tag"
                style={{
                  padding: "0.25rem 0.5rem",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "var(--foreground)",
                  border: "2px solid var(--border)",
                  backgroundColor: "#fff",
                  backgroundImage:
                    "repeating-linear-gradient(-32deg, transparent 0, transparent 5px, rgba(0,0,0,0.07) 5px, rgba(0,0,0,0.07) 6px)",
                }}
              >
                <Explain text={tech} />
              </span>
            ))}
          </div>

          {(github || demo || youtube) && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.5rem",
                marginTop: "0.25rem",
              }}
            >
              {github && (
                <Link
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="ink-stamp"
                >
                  {t("social_github")}
                </Link>
              )}
              {demo && (
                <Link
                  href={demo}
                  target="_blank"
                  rel="noreferrer"
                  className="ink-stamp"
                >
                  {t("demo")}
                </Link>
              )}
              {youtube && (
                <Link
                  href={youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="ink-stamp"
                >
                  {t("video")}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default memo(ProjectCard);
