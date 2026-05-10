import React, { useCallback, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useTheme } from "../../../../contexts/ThemeContext";
import "./Style.css";

const MyJourneySection = () => {
  const [activeTab, setActiveTab] = useState("education");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const educationData = [
    {
      year: "2018 — 2020",
      title: "MASTER DEGREE",
      subtitle: "UNIVERSITY",
      desc: "Advanced studies in computer science with focus on modern web technologies and full-stack development practices.",
      color: "var(--vt-red)",
    },
    {
      year: "2015 — 2018",
      title: "BACHELOR DEGREE",
      subtitle: "UNIVERSITY",
      desc: "Comprehensive computer science education covering algorithms, data structures, web development, and software engineering.",
      color: "var(--vt-blue)",
    },
    {
      year: "2012 — 2015",
      title: "HIGH SCHOOL",
      subtitle: "CITY NAME",
      desc: "Foundation in mathematics and science with early exposure to programming and computational thinking.",
      color: "var(--vt-red)",
    },
  ];

  const experienceData = [
    {
      year: "2020 — 2023",
      title: "WEB DEVELOPER",
      subtitle: "COMPANY",
      desc: "Full-stack web development with React, Node.js, and modern tooling. Built responsive applications with focus on UI/UX excellence.",
      color: "var(--vt-blue)",
    },
    {
      year: "2018 — 2020",
      title: "FRONTEND DEVELOPER",
      subtitle: "FIRM",
      desc: "Specialized in React.js and CSS-in-JS solutions. Collaborated with design teams to implement pixel-perfect interfaces.",
      color: "var(--vt-red)",
    },
    {
      year: "2015 — 2018",
      title: "INTERN",
      subtitle: "TECH CORP",
      desc: "Early career foundation with exposure to web development, team collaboration, and agile methodologies.",
      color: "var(--vt-blue)",
    },
  ];

  const currentData = activeTab === "education" ? educationData : experienceData;

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  return (
    <section 
      id="journey" 
      ref={sectionRef} 
      className={`vt-journey-section ${isDark ? "vt-journey-dark" : "vt-journey-light"}`}
    >
      {/* Top accent bar */}
      <div className="vt-journey-accent-bar" aria-hidden="true" />

      <div className="vt-journey-container">
        {/* ─── HEADER ─── */}
        <motion.div
          className="vt-journey-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="vt-journey-label">MY PATH</div>
          <h2 className="vt-journey-title">
            <span className="vt-title-bracket">[</span>
            <span className="vt-title-word">BUILD</span>
            <span className="vt-title-divider">/</span>
            <span className="vt-title-word vt-title-red">SHIP</span>
            <span className="vt-title-divider">/</span>
            <span className="vt-title-word vt-title-blue">SCALE</span>
            <span className="vt-title-bracket">]</span>
          </h2>
          <p className="vt-journey-subtitle">
            My journey through education and experience
          </p>
        </motion.div>

        {/* ─── TABS ─── */}
        <motion.div
          className="vt-journey-tabs"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            className={`vt-journey-tab ${activeTab === "education" ? "vt-tab-on" : "vt-tab-off"}`}
            onClick={() => handleTabChange("education")}
            aria-pressed={activeTab === "education"}
          >
            <span className="vt-tab-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </span>
            <span className="vt-tab-text">EDUCATION</span>
            {activeTab === "education" && (
              <motion.div
                layoutId="journeyTabIndicator"
                className="vt-tab-indicator"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
          </button>
          <button
            className={`vt-journey-tab ${activeTab === "experience" ? "vt-tab-on" : "vt-tab-off"}`}
            onClick={() => handleTabChange("experience")}
            aria-pressed={activeTab === "experience"}
          >
            <span className="vt-tab-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </span>
            <span className="vt-tab-text">EXPERIENCE</span>
            {activeTab === "experience" && (
              <motion.div
                layoutId="journeyTabIndicator"
                className="vt-tab-indicator"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
          </button>
        </motion.div>

        {/* ─── TIMELINE ─── */}
        <div className="vt-timeline">
          {/* Vertical line */}
          <div className="vt-timeline-line" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="vt-timeline-cards"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentData.map((item, index) => (
                <motion.div
                  key={`${activeTab}-${index}`}
                  className="vt-timeline-card"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  style={{ borderColor: item.color }}
                >
                  {/* Accent bar */}
                  <div
                    className="vt-card-accent"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />

                  {/* Marker dot on timeline */}
                  <div
                    className="vt-card-marker"
                    style={{ background: item.color, borderColor: item.color }}
                    aria-hidden="true"
                  />

                  {/* Index number */}
                  <div
                    className="vt-card-index"
                    style={{ color: item.color }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div className="vt-card-content">
                    <div className="vt-card-year">{item.year}</div>
                    <h3 className="vt-card-title">{item.title}</h3>
                    <p className="vt-card-org">{item.subtitle}</p>
                    <p className="vt-card-desc">{item.desc}</p>
                  </div>

                  {/* Corner accent */}
                  <div
                    className="vt-card-corner"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Corner accent */}
      <div className="vt-journey-corner" aria-hidden="true" />
    </section>
  );
};

export default React.memo(MyJourneySection);