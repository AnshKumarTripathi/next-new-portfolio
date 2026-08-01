"use client";

import { useState, useEffect, useRef } from "react";
import { t } from "@/lib/copy";

export default function MakerVideo() {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const videoContainerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "100px" }
    );

    if (videoContainerRef.current) {
      observer.observe(videoContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "54rem",
        marginLeft: "auto",
        marginRight: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "2.5rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
    >
      <header className="chapter-header">
        <span className="chapter-header-kicker">Chapter 3</span>
        <h2 className="chapter-header-title">Maker Video</h2>
        <div className="chapter-header-rule" />
        <p className="chapter-header-sub">{t("maker_video_subtitle")}</p>
      </header>

      <article
        ref={videoContainerRef}
        className="project-chapter"
        style={{
          width: "100%",
          maxWidth: "40rem",
          marginLeft: "auto",
          marginRight: "auto",
        }}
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
          <span className="manga-panel-label">SCENE.01</span>
          <span className="page-mark" style={{ opacity: 0.7 }}>
            VIDEO
          </span>
        </div>

        <div
          style={{
            padding: "1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div
            className="speech-bubble"
            style={{ alignSelf: "center", maxWidth: "28rem", width: "100%" }}
          >
            <p
              className="font-display"
              style={{ fontSize: "1rem", margin: "0 0 0.35rem" }}
            >
              {t("maker_video_latest_update")}
            </p>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                margin: "0 0 0.5rem",
                opacity: 0.65,
              }}
            >
              {t("maker_video_last_updated")}
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                lineHeight: 1.5,
                margin: 0,
                color: "var(--muted-foreground)",
              }}
            >
              {t("maker_video_description")}
            </p>
          </div>

          <div
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
              border: "3px solid var(--border)",
              boxShadow: "var(--ink-shadow-sm)",
              background: "var(--muted)",
              overflow: "hidden",
            }}
          >
            {shouldLoadVideo ? (
              <iframe
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  border: "none",
                  filter: "grayscale(100%)",
                }}
                src="https://www.youtube.com/embed/1n_kSMQ8z-Q?loading=lazy"
                title="Maker video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <button
                type="button"
                onClick={() => setShouldLoadVideo(true)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.75rem",
                  cursor: "pointer",
                  border: "none",
                  padding: 0,
                  background: "transparent",
                }}
              >
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "center / cover no-repeat url(https://img.youtube.com/vi/1n_kSMQ8z-Q/hqdefault.jpg)",
                    filter: "grayscale(100%)",
                    zIndex: 0,
                  }}
                />
                <span
                  className="sfx-label"
                  style={{
                    position: "relative",
                    zIndex: 1,
                    border: "3px solid var(--border)",
                    padding: "0.5rem 0.85rem",
                    background: "var(--background)",
                    boxShadow: "var(--ink-shadow-sm)",
                  }}
                >
                  PLAY !!
                </span>
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    background: "var(--background)",
                    padding: "0.25rem 0.5rem",
                    border: "2px solid var(--border)",
                  }}
                >
                  {t("maker_video_click_to_load")}
                </span>
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
