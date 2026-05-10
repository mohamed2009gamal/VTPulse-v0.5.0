import React, { useMemo } from "react";
import "./Style.css";

const VTPulseLoader = ({
  label = "VTPulse",
  subtext = "Loading...",
  progress = 0,
  variant = "default", // "default" | "minimal" | "fullscreen"
  size = "md", // "sm" | "md" | "lg"
}) => {
  const clampedProgress = useMemo(() => Math.min(Math.max(progress, 0), 100), [progress]);

  const sizeMap = {
    sm: { wrapper: "80px", core: "16px", ring: "60px" },
    md: { wrapper: "120px", core: "24px", ring: "90px" },
    lg: { wrapper: "160px", core: "32px", ring: "120px" },
  };

  const s = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`vt-loader-overlay vt-loader-${variant}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${label}, ${Math.round(clampedProgress)} percent complete`}
    >
      <div className="vt-loader-container">
        {/* Orbital rings */}
        <div
          className="vt-pulse-wrapper"
          style={{ width: s.wrapper, height: s.wrapper }}
        >
          <div
            className="vt-pulse-ring vt-pulse-ring-1"
            style={{ width: s.ring, height: s.ring }}
          />
          <div
            className="vt-pulse-ring vt-pulse-ring-2"
            style={{ width: s.ring, height: s.ring }}
          />
          <div
            className="vt-pulse-ring vt-pulse-ring-3"
            style={{ width: s.ring, height: s.ring }}
          />
          <div
            className="vt-pulse-core"
            style={{ width: s.core, height: s.core }}
          >
            <div className="vt-pulse-core-inner" />
          </div>
        </div>

        {/* Typography */}
        <div className="vt-loader-text">
          <span className="vt-loader-label">{label}</span>
          <span className="vt-loader-subtext">{subtext}</span>
        </div>

        {/* Progress */}
        <div className="vt-progress-track">
          <div className="vt-progress-bar">
            <div
              className="vt-progress-fill"
              style={{ transform: `scaleX(${clampedProgress / 100})` }}
            />
            <div className="vt-progress-glow" style={{ left: `${clampedProgress}%` }} />
          </div>
          <span className="vt-progress-text" aria-hidden="true">
            {Math.round(clampedProgress)}%
          </span>
        </div>

        {/* Decorative particles */}
        <div className="vt-loader-particles" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="vt-particle"
              style={{
                animationDelay: `${i * 0.4}s`,
                left: `${15 + i * 14}%`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default React.memo(VTPulseLoader);