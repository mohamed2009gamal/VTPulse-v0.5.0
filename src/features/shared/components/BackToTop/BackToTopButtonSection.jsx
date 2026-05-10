import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Style.css";

function BackToTopButton({ className = "", threshold = 300, smooth = true }) {
  const [visible, setVisible] = useState(false);
  const rafRef = useRef(null);
  const lastScrollRef = useRef(0);

  // Throttled scroll check using RAF
  const checkVisibility = useCallback(() => {
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const scrollY = window.scrollY || document.documentElement.scrollTop;

      // Only update state when crossing threshold to reduce re-renders
      if (scrollY > threshold && !visible) {
        setVisible(true);
      } else if (scrollY <= threshold && visible) {
        setVisible(false);
      }
      lastScrollRef.current = scrollY;
    });
  }, [threshold, visible]);

  useEffect(() => {
    window.addEventListener("scroll", checkVisibility, { passive: true });
    checkVisibility(); // Initial check

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [checkVisibility]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: smooth ? "smooth" : "auto",
    });
  }, [smooth]);

  return (
    <button
      type="button"
      className={`vt-back-to-top ${visible ? "vt-back-to-top-visible" : ""} ${className}`.trim()}
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      aria-hidden={!visible}
    >
      <div className="vt-back-to-top-ring" aria-hidden="true" />
      <div className="vt-back-to-top-ring vt-back-to-top-ring-2" aria-hidden="true" />
      <div className="vt-back-to-top-core">
        <svg
          className="vt-back-to-top-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </div>
    </button>
  );
}

export default React.memo(BackToTopButton);