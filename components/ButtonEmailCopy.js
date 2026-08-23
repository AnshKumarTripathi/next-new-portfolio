"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { t } from "@/lib/copy";

export default function ButtonEmailCopy({ label }) {
  const [isCopied, setIsCopied] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function fallbackCopy(email) {
    const textarea = document.createElement("textarea");
    textarea.value = email;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  async function copyEmail() {
    const email = t("email_address");

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        fallbackCopy(email);
      }
    } catch {
      fallbackCopy(email);
    }

    setIsCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsCopied(false), 2200);
  }

  const toast = (
    <AnimatePresence>
      {isCopied ? (
        <motion.p
          role="status"
          aria-live="polite"
          className="copy-toast"
          initial={{ opacity: 0, y: 10, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 10, x: "-50%" }}
          transition={{ duration: 0.18 }}
        >
          {t("email_copied")}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      <button type="button" className="ink-stamp" onClick={copyEmail}>
        {label ?? t("social_email")}
      </button>
      {isMounted ? createPortal(toast, document.body) : null}
    </>
  );
}
