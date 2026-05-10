import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "./Style.css";
import Navbar from "../shared/components/Navbar/Navbar";
import BackToTopButton from "../shared/components/BackToTop/BackToTopButtonSection";
import Footer from "../shared/components/Footer/Footer";
import TabNavigation from "../shared/components/TabNavigation/TabNavigation";

const SKILL_CATEGORIES = [
  {
    id: "languages",
    title: "PROGRAMMING LANGUAGES",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    skills: [
      { name: "PYTHON", level: 90 },
      { name: "JAVASCRIPT", level: 20 },
      { name: "TYPESCRIPT", level: 55 },
      { name: "C++", level: 85 },
      { name: "HTML & CSS", level: 99 },
      { name: "BASH/SHELL", level: 60 },
    ],
  },
  {
    id: "frameworks",
    title: "FRAMEWORKS & LIBRARIES",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    skills: [
      { name: "REACT.JS", level: 90 },
      { name: "NEXT.JS", level: 40 },
      { name: "TAILWIND CSS", level: 90 },
    ],
  },
  {
    id: "tools",
    title: "TOOLS & PLATFORMS",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: "GITHUB", level: 95 },
      { name: "VS CODE", level: 90 },
      { name: "FIGMA", level: 40 },
      { name: "AWS", level: 20 },
      { name: "GOOGLE CLOUD", level: 70 },
      { name: "KALI LINUX", level: 40 },
    ],
  },
  {
    id: "soft-skills",
    title: "SOFT SKILLS",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    skills: [
      { name: "PROBLEM SOLVING", level: 90 },
      { name: "TEAMWORK", level: 95 },
      { name: "UI DESIGN", level: 35 },
      { name: "COMMUNICATION", level: 90 },
      { name: "CREATIVITY", level: 80 },
      { name: "ADAPTABILITY", level: 85 },
      { name: "TIME MANAGEMENT", level: 75 },
      { name: "REMOTE WORK", level: 75 },
    ],
  },
];

const STATS = [
  { num: "25+", label: "SKILLS MASTERED" },
  { num: "08", label: "PROGRAMMING LANGUAGES" },
  { num: "06+", label: "FRAMEWORKS & LIBRARIES" },
  { num: "07", label: "EXPERT TECHNOLOGIES" },
];

const LEGEND = [
  { label: "0-50%: FOUNDATIONAL" },
  { label: "50-75%: INTERMEDIATE" },
  { label: "75-100%: EXPERT" },
];

const SkillsPage = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-50px" });
  const [animatedLevels, setAnimatedLevels] = useState(
    SKILL_CATEGORIES.map((cat) => cat.skills.map(() => 0))
  );

  useEffect(() => {
    if (!isInView) return;
    const targets = SKILL_CATEGORIES.map((cat) => cat.skills.map((s) => s.level));
    const duration = 1500;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedLevels(targets.map((cat) => cat.map((t) => Math.floor(t * eased))));
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [isInView]);

  // Helper to get bar color class based on level
  const getBarClass = (level) => {
    if (level >= 75) return "vt-sp-bar-expert";
    if (level >= 50) return "vt-sp-bar-intermediate";
    return "vt-sp-bar-foundational";
  };

  return (
    <div className="vt-sp-root" ref={sectionRef}>
      <Navbar />
      {/* Hero */}
      <motion.section
        className="vt-sp-hero"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="vt-sp-hero-accent" />
        <div className="vt-sp-hero-content">
          <div className="vt-sp-hero-label">// SKILLS & EXPERTISE</div>
          <h1 className="vt-sp-hero-title">
            <span className="vt-sp-title-bracket">[</span>
            <span className="vt-sp-title-word vt-sp-accent-primary">SKILLS</span>
            <span className="vt-sp-title-divider">/</span>
            <span className="vt-sp-title-word vt-sp-accent-secondary">EXPERTISE</span>
            <span className="vt-sp-title-bracket">]</span>
          </h1>
          <p className="vt-sp-hero-subtitle">
            A COMPREHENSIVE OVERVIEW OF MY TECHNICAL PROFICIENCY AND PROFESSIONAL CAPABILITIES
          </p>
        </div>
      </motion.section>

      {/* Overview */}
      <motion.section
        className="vt-sp-overview"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="vt-sp-overview-content">
          <div className="vt-sp-section-header">
            <span className="vt-sp-section-accent">//</span>
            <h2 className="vt-sp-section-title">TECHNICAL PROFICIENCY</h2>
          </div>
          <p className="vt-sp-overview-text">
            WITH YEARS OF DEDICATED DEVELOPMENT EXPERIENCE, I HAVE BUILT EXPERTISE ACROSS MODERN WEB TECHNOLOGIES,
            PROGRAMMING LANGUAGES, AND DEVELOPMENT TOOLS. EACH SKILL IS RATED BASED ON PRACTICAL PROJECT EXPERIENCE
            AND DEMONSTRATED PROFICIENCY LEVELS.
          </p>
          <div className="vt-sp-legend">
            {LEGEND.map((item, idx) => (
              <div key={item.label} className="vt-sp-legend-item">
                <div className={`vt-sp-legend-dot ${idx === 0 ? "vt-sp-dot-foundational" : idx === 1 ? "vt-sp-dot-intermediate" : "vt-sp-dot-expert"}`} />
                <span className="vt-sp-legend-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Skills Grid */}
      <section className="vt-sp-grid-section">
        <div className="vt-sp-grid">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              className="vt-sp-card"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="vt-sp-card-accent" />
              <div className="vt-sp-card-header">
                <div className="vt-sp-card-icon">
                  {category.icon}
                </div>
                <h3 className="vt-sp-card-title">{category.title}</h3>
              </div>
              <ul className="vt-sp-skills-list">
                {category.skills.map((skill, skillIdx) => {
                  const level = animatedLevels[catIdx][skillIdx];
                  const barClass = getBarClass(skill.level);
                  return (
                    <li key={skillIdx} className="vt-sp-skill-item">
                      <div className="vt-sp-skill-row">
                        <span className="vt-sp-skill-name">{skill.name}</span>
                        <span className={`vt-sp-skill-badge ${barClass}`}>
                          {level}%
                        </span>
                      </div>
                      <div className="vt-sp-progress-track">
                        <motion.div
                          className={`vt-sp-progress-fill ${barClass}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${level}%` }}
                          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 + skillIdx * 0.08 }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <motion.section
        className="vt-sp-stats-section"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="vt-sp-section-header">
          <span className="vt-sp-section-accent">//</span>
          <h2 className="vt-sp-section-title">BY THE NUMBERS</h2>
        </div>
        <div className="vt-sp-stats-grid">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="vt-sp-stat-box"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              data-stat-index={i}
            >
              <div className="vt-sp-stat-accent" />
              <div className="vt-sp-stat-number">{stat.num}</div>
              <div className="vt-sp-stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="vt-sp-cta"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="vt-sp-cta-accent" />
        <div className="vt-sp-cta-content">
          <h2 className="vt-sp-cta-title">
            <span className="vt-sp-title-bracket">[</span>
            READY TO <span className="vt-sp-accent-primary">COLLABORATE</span>?
            <span className="vt-sp-title-bracket">]</span>
          </h2>
          <p className="vt-sp-cta-text">
            LET'S BUILD SOMETHING AMAZING TOGETHER WITH THESE SKILLS
          </p>
          <div className="vt-sp-cta-buttons">
            <button className="vt-sp-btn vt-sp-btn-primary">
              <span>DOWNLOAD RESUME</span>
              <span className="vt-sp-btn-arrow">→</span>
            </button>
            <button className="vt-sp-btn vt-sp-btn-outline">
              START A PROJECT
            </button>
          </div>
        </div>
      </motion.section>

      <div className="vt-sp-corner" />
      <BackToTopButton className="fixed-backtotop" />
      <Footer />
      <div className="tab-nav-container">
        <TabNavigation />
      </div>
    </div>
  );
};

export default SkillsPage;