import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../../../contexts/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import "./Style.css";

import PC1Dark from "./Images/PC/PC_FIRST_BACKGROUNDS/PC_FIRST_DARK_BACKGROUND.png";
import PC1Light from "./Images/PC/PC_FIRST_BACKGROUNDS/PC_FIRST_LIGHT_BACKGROUND.png";
import PC2Dark from "./Images/PC/PC_SEC_BACKGROUNDS/PC_SEC_DARK_BACKGROUND.png";
import PC2Light from "./Images/PC/PC_SEC_BACKGROUNDS/PC_SEC_LIGHT_BACKGROUND.png";
import PC3Dark from "./Images/PC/PC_THIRD_BACKGROUNDS/PC_THIRD_DARK_BACKGROUND.png";
import PC3Light from "./Images/PC/PC_THIRD_BACKGROUNDS/PC_THIRD_LIGHT_BACKGROUND.png";

const DARK_IMAGES = [PC1Dark, PC2Dark, PC3Dark];
const LIGHT_IMAGES = [PC1Light, PC2Light, PC3Light];

const SERVICE_ITEMS = [
  { color: "var(--vt-red)", label: "PERSONAL BRANDS & DIGITAL IDENTITY" },
  { color: "var(--vt-blue)", label: "STARTUP LAUNCHES & MVPS" },
  { color: "var(--vt-text-muted)", label: "TECHNICAL CHALLENGES & CLEAN CODE" },
];

const STATS = [
  { num: "03+", label: "YEARS EXPERIENCE" },
  { num: "20+", label: "PROJECTS DELIVERED" },
  { num: "100%", label: "CLIENT SATISFACTION" },
];

export default function WelcomeSection() {
  const [idx, setIdx] = useState(0);
  const [typeText, setTypeText] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [fading, setFading] = useState(false);
  const sectionRef = useRef(null);
  const { theme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";

  const slides = t("welcome.slides", { returnObjects: true });
  const slide = slides[idx];

  /* bg cycle 25s */
  useEffect(() => {
    const timer = setTimeout(() => goTo((idx + 1) % 3), 25000);
    return () => clearTimeout(timer);
  }, [idx]);

  const goTo = useCallback((next) => {
    if (next === idx) return;
    setFading(true);
    setTimeout(() => {
      setIdx(next);
      setCharIdx(0);
      setDeleting(false);
      setTypeText("");
      setFading(false);
    }, 700);
  }, [idx]);

  /* typing effect */
  useEffect(() => {
    const text = slide.sub;
    if (!deleting && charIdx === text.length) {
      const timer = setTimeout(() => setDeleting(true), 4000);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      if (!deleting) {
        setTypeText(text.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else {
        setTypeText(text.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
        if (charIdx - 1 === 0) setDeleting(false);
      }
    }, deleting ? 35 : 52);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, slide.sub]);

  /* scroll reveal */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("vt-ws-show", e.isIntersecting)
        ),
      { threshold: 0.12 }
    );
    const els = sectionRef.current?.querySelectorAll(".vt-ws-reveal");
    els?.forEach((el) => obs.observe(el));
    return () => els?.forEach((el) => obs.unobserve(el));
  }, []);

  const bgImg = (isDark ? DARK_IMAGES : LIGHT_IMAGES)[idx];

  return (
    <main
      id="hero"
      ref={sectionRef}
      className={`vt-ws-root ${isDark ? "vt-ws-dark" : "vt-ws-light"} ${
        fading ? "vt-ws-out" : "vt-ws-in"
      }`}
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="vt-ws-overlay" />

      {/* ── HERO GRID ── */}
      <div className="vt-ws-hero">
        {/* LEFT COLUMN */}
        <div className="vt-ws-left">
          {/* ROW 1: tag + count */}
          <motion.div
            className="vt-ws-reveal vt-ws-tag-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="vt-ws-tag">{slide.tag.toUpperCase()}</span>
            <div className="vt-ws-rule" />
            <span className="vt-ws-count">
              {String(idx + 1).padStart(2, "0")} / 03
            </span>
          </motion.div>

          {/* ROW 2: big words */}
          <motion.h1
            className="vt-ws-words vt-ws-reveal"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={`w0-${idx}`}
                className="vt-ws-word vt-ws-w0"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.4 }}
              >
                {slide.words[0].toUpperCase()}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={`w1-${idx}`}
                className="vt-ws-word vt-ws-w1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: 0.05 }}
              >
                {slide.words[1].toUpperCase()}
              </motion.span>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.span
                key={`w2-${idx}`}
                className="vt-ws-word vt-ws-w2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {slide.words[2].toUpperCase()}
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          {/* ROW 3: identity */}
          <motion.div
            className="vt-ws-reveal vt-ws-identity"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="vt-ws-name">
              <span className="vt-ws-name-bracket">[</span>
              MOHAMED GAMAL
              <span className="vt-ws-name-bracket">]</span>
            </p>
            <p className="vt-ws-sub">
              {typeText.toUpperCase()}
              <span className="vt-ws-cursor" />
            </p>
          </motion.div>

          {/* ROW 4: actions */}
          <motion.div
            className="vt-ws-reveal vt-ws-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="vt-ws-btn vt-ws-btn-primary">
              <span>{t("welcome.getStarted").toUpperCase()}</span>
              <span className="vt-ws-btn-arrow">→</span>
            </button>
            <button className="vt-ws-btn vt-ws-btn-ghost">
              {t("welcome.viewProjects").toUpperCase()}
            </button>
          </motion.div>

          {/* ROW 5: chips */}
          <motion.div
            className="vt-ws-reveal vt-ws-chips"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {t("welcome.chips", { returnObjects: true }).map((s) => (
              <span key={s} className="vt-ws-chip">
                {s.toUpperCase()}
              </span>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <motion.div
          className="vt-ws-right vt-ws-reveal"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ROW 1: progress segs + slide label */}
          <div className="vt-ws-right-row1">
            <div className="vt-ws-segs">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  className={`vt-ws-seg ${
                    i === idx ? "vt-ws-seg-on" : "vt-ws-seg-off"
                  }`}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <span className="vt-ws-slide-label">
              {slide.label.toUpperCase()}
            </span>
          </div>

          {/* ROW 2: big index number */}
          <div className="vt-ws-idx-block">
            <AnimatePresence mode="wait">
              <motion.span
                key={`idx-${idx}`}
                className="vt-ws-idx-big"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {String(idx + 1).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className="vt-ws-idx-of">/03</span>
          </div>

          {/* ROW 3: stats */}
          <div className="vt-ws-stats">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="vt-ws-stat">
                <span
                  className="vt-ws-stat-n"
                  style={{ color: i % 2 === 0 ? "var(--vt-red)" : "var(--vt-blue)" }}
                >
                  {stat.num}
                </span>
                <span className="vt-ws-stat-l">{stat.label}</span>
                <div
                  className="vt-ws-stat-line"
                  style={{ background: i % 2 === 0 ? "var(--vt-red)" : "var(--vt-blue)" }}
                />
              </div>
            ))}
          </div>

          {/* ROW 4: services */}
          <div className="vt-ws-services">
            <div className="vt-ws-services-header">
              <span className="vt-ws-services-bracket">[</span>
              <span className="vt-ws-services-title">FOCUS AREAS</span>
              <span className="vt-ws-services-bracket">]</span>
            </div>
            {SERVICE_ITEMS.map((svc) => (
              <div key={svc.label} className="vt-ws-service-item">
                <span
                  className="vt-ws-svc-dot"
                  style={{ background: svc.color }}
                />
                <span className="vt-ws-svc-text">{svc.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Bottom Dots ── */}
      <div className="vt-ws-dots">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            className={`vt-ws-dot ${i === idx ? "vt-ws-dot-on" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Corner Accent ── */}
      <div className="vt-ws-corner" aria-hidden="true" />
    </main>
  );
}