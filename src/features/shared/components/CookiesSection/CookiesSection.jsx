import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BACKEND_BASE } from "../../../../services/api";
import "./Style.css";

const CookiesSection = () => {
  const [accepted, setAccepted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const recordChoice = useCallback(async (status) => {
    try {
      await fetch(`${BACKEND_BASE}/api/track/cookie`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        keepalive: true,
      });
    } catch {
      // Silently ignore tracking failures
    }
  }, []);

  useEffect(() => {
    const cookieChoice = localStorage.getItem("cookiesAccepted");
    setAccepted(cookieChoice !== null);
    const t = setTimeout(() => setMounted(true), 400);
    return () => clearTimeout(t);
  }, []);

  const handleAccept = useCallback(() => {
    localStorage.setItem("cookiesAccepted", "true");
    setAccepted(true);
    recordChoice("accepted");
  }, [recordChoice]);

  const handleDecline = useCallback(() => {
    localStorage.setItem("cookiesAccepted", "false");
    setAccepted(true);
    recordChoice("rejected");
  }, [recordChoice]);

  if (accepted || !mounted) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="vt-cookies-wrapper"
        role="dialog"
        aria-live="polite"
        aria-label="Cookie consent"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="vt-cookies-card">
          {/* Top accent: blue + red gradient */}
          <div className="vt-cookies-accent" aria-hidden="true" />

          <div className="vt-cookies-content">
            {/* Icon + Title */}
            <div className="vt-cookies-header">
              <div className="vt-cookies-icon-wrap">
                <svg
                  className="vt-cookies-icon"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a4 4 0 0 0 4 4" />
                  <path d="M12 22a4 4 0 0 1-4-4" />
                  <path d="M20 12a4 4 0 0 1-4 4" />
                  <path d="M4 12a4 4 0 0 0 4-4" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <h3 className="vt-cookies-title">Cookie Preferences</h3>
            </div>

            <p className="vt-cookies-desc">
              We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.
            </p>

            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="vt-cookies-link"
            >
              <span>Privacy Policy</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>

          <div className="vt-cookies-actions">
            <button
              type="button"
              className="vt-cookies-btn vt-cookies-decline"
              onClick={handleDecline}
            >
              Decline
            </button>
            <button
              type="button"
              className="vt-cookies-btn vt-cookies-accept"
              onClick={handleAccept}
            >
              Accept All
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default React.memo(CookiesSection);