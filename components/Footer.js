"use client";

import { memo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/AnshKumarTripathi",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ansh-kumar-tripathi-64841a2b5/",
  },
  {
    label: "Email",
    href: "mailto:anshtrips07@gmail.com",
  },
];

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{
        width: "100%",
        maxWidth: "54rem",
        marginLeft: "auto",
        marginRight: "auto",
        marginTop: "4rem",
        marginBottom: "2rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
    >
      <article className="project-chapter">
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
          <span className="manga-panel-label">END</span>
          <span className="page-mark" style={{ opacity: 0.7 }}>
            CONTACT
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <div>
            <p
              className="font-display"
              style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)", margin: 0 }}
            >
              Ansh Kumar Tripathi
            </p>
            <p
              style={{
                fontSize: "0.75rem",
                color: "var(--muted-foreground)",
                marginTop: "0.4rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Software Engineer · Linux · AI · Web
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.55rem",
            }}
          >
            <Link
              href="https://old.anshkumartripathi.space/#contact"
              target="_blank"
              rel="noreferrer"
              className="ink-stamp"
            >
              Contact
            </Link>
            {contactLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="ink-stamp"
              >
                {label}
              </Link>
            ))}
            <Link
              href="https://certificates.anshkumartripathi.space"
              target="_blank"
              rel="noreferrer"
              className="ink-stamp"
            >
              Certificates
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.5rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--muted-foreground)",
            }}
          >
            <span className="relative group inline-block cursor-default">
              <span style={{ borderBottom: "2px dashed var(--border)" }}>
                AI portfolio
              </span>
              <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10"
                style={{
                  backgroundColor: "var(--background)",
                  border: "2px solid var(--border)",
                  boxShadow: "2px 2px 0 #000",
                  color: "var(--foreground)",
                  padding: "0.25rem 0.5rem",
                  textTransform: "none",
                  letterSpacing: 0,
                }}
              >
                coming soon
              </span>
            </span>
            <span>·</span>
            <span className="relative group inline-block cursor-default">
              <span style={{ borderBottom: "2px dashed var(--border)" }}>
                Game portfolio
              </span>
              <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10"
                style={{
                  backgroundColor: "var(--background)",
                  border: "2px solid var(--border)",
                  boxShadow: "2px 2px 0 #000",
                  color: "var(--foreground)",
                  padding: "0.25rem 0.5rem",
                  textTransform: "none",
                  letterSpacing: 0,
                }}
              >
                coming soon
              </span>
            </span>
            <span>·</span>
            <span className="relative group inline-block cursor-default">
              <span style={{ borderBottom: "2px dashed var(--border)" }}>
                Cyber portfolio
              </span>
              <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10"
                style={{
                  backgroundColor: "var(--background)",
                  border: "2px solid var(--border)",
                  boxShadow: "2px 2px 0 #000",
                  color: "var(--foreground)",
                  padding: "0.25rem 0.5rem",
                  textTransform: "none",
                  letterSpacing: 0,
                }}
              >
                coming soon
              </span>
            </span>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "var(--muted-foreground)",
            borderTop: "3px solid var(--border)",
            padding: "0.75rem 1rem",
            background: "var(--muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          © 2026 Ansh Kumar Tripathi · To Be Continued…
        </div>
      </article>
    </motion.footer>
  );
}

export default memo(Footer);
