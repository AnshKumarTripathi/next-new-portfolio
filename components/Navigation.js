"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { t } from "@/lib/copy";

export default function Navigation() {
  const navItems = [
    { id: "about", name: t("about"), href: "/" },
    { id: "experience", name: t("experience"), href: "#experience" },
    { id: "projects", name: t("projects"), href: "#projects" },
    { id: "blog", name: t("blog"), href: "#blog" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isDesktop, setIsDesktop] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const lastIsScrolledRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = [
      { id: "hero", navId: "about" },
      { id: "experience", navId: "experience" },
      { id: "projects", navId: "projects" },
      { id: "blog", navId: "blog" },
    ];

    const sectionRatios = new Map();

    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        sectionRatios.set(entry.target.id, entry.intersectionRatio);
      });

      let maxRatio = 0;
      let activeNavId = "about";

      sections.forEach(({ id, navId }) => {
        const ratio = sectionRatios.get(id) || 0;
        if (ratio > maxRatio) {
          maxRatio = ratio;
          activeNavId = navId;
        }
      });

      setActiveSection(activeNavId);
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const checkInitialSection = () => {
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, navId } = sections[i];
        const element = document.getElementById(id);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(navId);
          break;
        }
      }

      if (window.scrollY < 50) setActiveSection("about");
    };

    const timeoutId = setTimeout(checkInitialSection, 200);

    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, [pathname]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.matchMedia("(min-width: 768px)").matches);
    };

    checkScreenSize();

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = (e) => setIsDesktop(e.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    const initialIsScrolled = window.scrollY > 50;
    lastIsScrolledRef.current = initialIsScrolled;
    requestAnimationFrame(() => setIsScrolled(initialIsScrolled));
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const newIsScrolled = latest > 50;
    if (newIsScrolled !== lastIsScrolledRef.current) {
      setIsScrolled(newIsScrolled);
      lastIsScrolledRef.current = newIsScrolled;
    }
  });

  const brandLink = (
    <Link
      href="/"
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          setActiveSection("about");
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          setActiveSection("about");
        }
      }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        textDecoration: "none",
      }}
    >
      <div
        style={{
          width: "2rem",
          height: "2rem",
          borderRadius: 0,
          backgroundColor: "var(--foreground)",
          border: "2px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.7rem",
          fontWeight: 700,
          color: "var(--background)",
          flexShrink: 0,
          fontFamily: "var(--font-archivo-black), sans-serif",
        }}
      >
        AKT
      </div>
      <span
        className="font-display"
        style={{
          fontSize: "0.95rem",
          color: "var(--foreground)",
          letterSpacing: "0.02em",
        }}
      >
        ANSH
      </span>
    </Link>
  );

  function renderNavLink(item, { onNavigate } = {}) {
    const isExternal = item.href.startsWith("http");
    const isAnchor = item.href.startsWith("#");

    let isActive = false;
    if (isAnchor) {
      isActive = pathname === "/" && activeSection === item.id;
    } else if (!isExternal) {
      isActive = pathname === item.href && activeSection === "about";
    }

    const handleClick = (e) => {
      onNavigate?.();
      if (isAnchor) {
        e.preventDefault();
        const sectionName = item.href.replace("#", "");
        setActiveSection(sectionName);
        const element = document.querySelector(item.href);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 100,
            behavior: "smooth",
          });
        }
      } else if (item.href === "/" && pathname === "/") {
        e.preventDefault();
        setActiveSection("about");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    return (
      <Link
        key={item.id}
        href={item.href}
        onClick={handleClick}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        style={{
          fontSize: "0.8rem",
          fontWeight: 700,
          color: "var(--foreground)",
          textDecoration: "none",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          borderBottom: isActive ? "3px solid var(--foreground)" : "3px solid transparent",
          paddingBottom: "0.15rem",
          background: isActive ? "var(--muted)" : "transparent",
          paddingLeft: "0.35rem",
          paddingRight: "0.35rem",
        }}
      >
        {item.name}
      </Link>
    );
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: isDesktop ? "block" : "none",
          borderBottom: "3px solid var(--border)",
          backgroundColor: isScrolled ? "var(--background)" : "var(--background)",
          boxShadow: isScrolled ? "0 3px 0 #000" : "none",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "3.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              maxWidth: "60rem",
              marginLeft: "auto",
              marginRight: "auto",
              paddingLeft: "1.5rem",
              paddingRight: "1.5rem",
            }}
          >
            {brandLink}
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              {navItems.map((item) => renderNavLink(item))}
            </div>
          </div>
        </div>
      </motion.nav>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: isDesktop ? "none" : "block",
          borderBottom: "3px solid var(--border)",
          backgroundColor: "var(--background)",
        }}
      >
        <div
          style={{
            display: "flex",
            height: "3.5rem",
            alignItems: "center",
            justifyContent: "space-between",
            paddingLeft: "1.5rem",
            paddingRight: "1.5rem",
          }}
        >
          {brandLink}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2.5rem",
              height: "2.5rem",
              border: "2px solid var(--border)",
              background: "var(--background)",
              boxShadow: "2px 2px 0 #000",
              cursor: "pointer",
            }}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
        </div>
      </motion.nav>

      <motion.div
        initial={false}
        animate={{
          height: isMobileMenuOpen ? "auto" : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.25 }}
        style={{
          position: "fixed",
          top: "3.5rem",
          left: 0,
          right: 0,
          zIndex: 40,
          overflow: "hidden",
          backgroundColor: "var(--background)",
          borderBottom: "3px solid var(--border)",
          display: isDesktop ? "none" : "block",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            paddingLeft: "1.5rem",
            paddingRight: "1.5rem",
            paddingTop: "1rem",
            paddingBottom: "1rem",
          }}
        >
          {navItems.map((item) =>
            renderNavLink(item, {
              onNavigate: () => setIsMobileMenuOpen(false),
            })
          )}
        </div>
      </motion.div>
    </>
  );
}
