import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "../../../../contexts/ThemeContext";
import "./Style.css";

function ScrollButton({ className = "", scrollAmount = 400, topThreshold = 50 }) {
  const [enabled, setEnabled] = useState(true);
  const { theme } = useTheme();
  const rafRef = useRef(null);
  const scrollRef = useRef(null);

  // Single source of truth for scroll metrics
  const getScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el || el === document.scrollingElement) {
      return {
        top: window.scrollY || document.documentElement.scrollTop || 0,
        height: document.documentElement.scrollHeight,
        viewport: window.innerHeight,
      };
    }
    return {
      top: el.scrollTop,
      height: el.scrollHeight,
      viewport: el.clientHeight,
    };
  }, []);

  // Throttled scroll handler using RAF
  const handleScroll = useCallback(() => {
    if (rafRef.current) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const { top, height, viewport } = getScrollMetrics();

      const isNearTop = top <= topThreshold;
      const isShortPage = height <= viewport + 200;
      const shouldShow = isNearTop || isShortPage;

      setEnabled((prev) => (prev !== shouldShow ? shouldShow : prev));
    });
  }, [getScrollMetrics, topThreshold]);

  useEffect(() => {
    // Simplified container detection: prefer explicit, fallback to document
    const findScrollContainer = () => {
      const candidates = [
        document.scrollingElement,
        document.documentElement,
        document.body,
        ...Array.from(document.body?.children ?? []),
      ];

      for (const el of candidates) {
        if (!el) continue;
        try {
          const { overflowY } = window.getComputedStyle(el);
          const canScroll = el.scrollHeight > el.clientHeight + 1;
          if (canScroll && /auto|scroll|overlay/.test(overflowY)) {
            return el;
          }
        } catch {
          // Skip inaccessible nodes
        }
      }
      return document.scrollingElement || document.documentElement;
    };

    scrollRef.current = findScrollContainer();

    // Use single listener on window for simplicity; most apps scroll on body/html
    const target = window;
    target.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      target.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  const handleClick = useCallback(() => {
    const el = scrollRef.current;
    const behavior = "smooth";

    if (el && el !== document.scrollingElement && typeof el.scrollBy === "function") {
      el.scrollBy({ top: scrollAmount, behavior });
      return;
    }
    window.scrollBy({ top: scrollAmount * 0.5, behavior });
  }, [scrollAmount]);

  const strokeColor = theme === "dark" ? "#FFFFFF" : "#000000";

  return (
    <div
      className={`scroll-button-container ${enabled ? "" : "hidden"} ${className}`.trim()}
      aria-hidden={!enabled}
    >
      <button
        type="button"
        className="scroll-button"
        onClick={handleClick}
        aria-label="Scroll down"
        disabled={!enabled}
      >
        {/* Top accent divider */}
        <div className="scroll-divider" aria-hidden="true" />

        {/* Label */}
        <span className="scroll-label">SCROLL</span>

        {/* Double chevron icon */}
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M6 9l6 6 6-6M6 15l6 6 6-6"
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>

        {/* Bottom accent line */}
        <div className="scroll-accent-line" aria-hidden="true" />
      </button>
    </div>
  );
}

export default React.memo(ScrollButton);