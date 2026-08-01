import Image from "next/image";
import Link from "next/link";
import { t } from "@/lib/copy";

const socials = [
  { label: "EMAIL", href: "mailto:anshtrips07@gmail.com" },
  { label: "GITHUB", href: "https://github.com/AnshKumarTripathi" },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/ansh-kumar-tripathi-64841a2b5/",
  },
];

export default function Hero() {
  const allLinks = [
    ...socials,
    {
      label: "RESUME",
      href: "/resume.pdf",
      isDownload: true,
    },
  ];

  return (
    <section
      id="hero"
      className="manga-hero-bg"
      style={{
        minHeight: "calc(100vh - 3.5rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1rem",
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
          gap: "1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span className="page-mark">01</span>
          <span className="page-mark">PROFILE</span>
        </div>

        <div
          className="hero-splash"
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 1fr",
            gridTemplateRows: "auto 1fr",
            gap: "0.85rem",
          }}
        >
          {/* Splash name panel + landscape art */}
          <div
            className="manga-panel"
            style={{
              gridRow: "1 / 3",
              minHeight: "22rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "1.75rem",
              position: "relative",
              overflow: "hidden",
              backgroundColor: "var(--background)",
            }}
          >
            <Image
              src="/hero-images/2.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 55rem"
              style={{
                objectFit: "cover",
                objectPosition: "center",
                opacity: 0.35,
              }}
            />

            <div
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: "min(100%, 18rem)",
              }}
            >
              <p
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem",
                  display: "inline-block",
                  padding: "0.15rem 0.35rem",
                  border: "2px solid var(--border)",
                }}
              >
                {t("welcome_message")}
              </p>
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(2.2rem, 6vw, 3.6rem)",
                  lineHeight: 0.95,
                  color: "var(--foreground)",
                  marginBottom: "0.75rem",
                }}
              >
                {t("hero_title")}
              </h1>
              <div
                style={{
                  width: "5rem",
                  height: "4px",
                  background: "var(--foreground)",
                }}
              />
            </div>
          </div>

          {/* Status bubble */}
          <div className="speech-bubble" style={{ alignSelf: "start" }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "0.4rem",
                opacity: 0.7,
              }}
            >
              Status
            </p>
            <p
              className="font-display"
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.25,
                margin: 0,
              }}
            >
              {t("hero_subtitle")}
            </p>
          </div>

          {/* Bio caption panel */}
          <div
            className="manga-panel"
            style={{
              padding: "1.25rem 1.35rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                borderBottom: "2px solid var(--border)",
                paddingBottom: "0.4rem",
              }}
            >
              Caption
            </p>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--foreground)",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              {t("hero_desc")}
            </p>
          </div>
        </div>

        {/* CTA stamp strip */}
        <div
          className="manga-panel"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.65rem",
            padding: "0.9rem 1rem",
          }}
        >
          <span
            className="page-mark"
            style={{ marginRight: "0.35rem", opacity: 0.65 }}
          >
            CONTINUE →
          </span>
          {allLinks.map(({ label, href, isDownload }) =>
            isDownload ? (
              <a
                key={label}
                href={href}
                download="Ansh Kumar Tripathi - Resume.pdf"
                className="ink-stamp"
              >
                {t("resume")}
              </a>
            ) : (
              <Link
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="ink-stamp"
              >
                {t(`social_${label.toLowerCase()}`)}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}
