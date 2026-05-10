import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../contexts/ThemeContext";
import "./Style.css";

function SkillsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const controls = useAnimation();
  const [activeCategory, setActiveCategory] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const skillCategories = [
    {
      id: "languages",
      title: "PROGRAMMING LANGUAGES",
      color: "var(--vt-red)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        </svg>
      ),
      skills: [
        { name: "PYTHON", level: 90, color: "var(--vt-red)", icon: "🐍" },
        { name: "JAVASCRIPT", level: 20, color: "var(--vt-blue)", icon: "⚡" },
        { name: "TYPESCRIPT", level: 55, color: "var(--vt-blue)", icon: "📘" },
        { name: "C++", level: 85, color: "var(--vt-red)", icon: "⚙️" },
        { name: "HTML & CSS", level: 99, color: "var(--vt-red)", icon: "🎨" },
        { name: "BASH/SHELL", level: 60, color: "var(--vt-blue)", icon: "🐚" },
      ],
    },
    {
      id: "frameworks",
      title: "FRAMEWORKS & LIBRARIES",
      color: "var(--vt-blue)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
        </svg>
      ),
      skills: [
        { name: "REACT.JS", level: 90, color: "var(--vt-blue)", icon: "⚛️" },
        { name: "NEXT.JS", level: 40, color: "var(--vt-text-muted)", icon: "▲" },
        { name: "TAILWIND CSS", level: 90, color: "var(--vt-blue)", icon: "🌊" },
        { name: "NODE.JS", level: 65, color: "var(--vt-red)", icon: "🟢" },
      ],
    },
    {
      id: "tools",
      title: "TOOLS & PLATFORMS",
      color: "var(--vt-red)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      skills: [
        { name: "GITHUB", level: 95, color: "var(--vt-red)", icon: "🐙" },
        { name: "VS CODE", level: 90, color: "var(--vt-blue)", icon: "📝" },
        { name: "FIGMA", level: 40, color: "var(--vt-text-muted)", icon: "🎯" },
        { name: "AWS", level: 20, color: "var(--vt-text-muted)", icon: "☁️" },
        { name: "GOOGLE CLOUD", level: 70, color: "var(--vt-blue)", icon: "🔷" },
        { name: "DOCKER", level: 55, color: "var(--vt-blue)", icon: "🐳" },
      ],
    },
    {
      id: "soft-skills",
      title: "SOFT SKILLS",
      color: "var(--vt-blue)",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      skills: [
        { name: "PROBLEM SOLVING", level: 90, color: "var(--vt-red)", icon: "🧩" },
        { name: "TEAMWORK", level: 95, color: "var(--vt-blue)", icon: "🤝" },
        { name: "UI DESIGN", level: 35, color: "var(--vt-text-muted)", icon: "✏️" },
        { name: "COMMUNICATION", level: 90, color: "var(--vt-red)", icon: "💬" },
        { name: "CREATIVITY", level: 80, color: "var(--vt-blue)", icon: "💡" },
        { name: "ADAPTABILITY", level: 85, color: "var(--vt-red)", icon: "🔄" },
      ],
    },
  ];

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const CircularProgress = ({ percentage, color, name, icon }) => {
    const [progress, setProgress] = useState(0);
    const circleRef = useRef(null);
    const isCircleInView = useInView(circleRef, { once: true });

    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    useEffect(() => {
      if (isCircleInView) {
        const timer = setTimeout(() => setProgress(percentage), 400);
        return () => clearTimeout(timer);
      }
    }, [isCircleInView, percentage]);

    return (
      <motion.div
        ref={circleRef}
        className="vt-skill-circle"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <div className="vt-skill-circle-inner">
          <svg className="vt-skill-circle-svg" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="vt-skill-circle-track"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="vt-skill-circle-progress"
            />
          </svg>
          <div className="vt-skill-circle-content">
            <motion.span
              className="vt-skill-circle-percent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {progress}%
            </motion.span>
            <span className="vt-skill-circle-icon">{icon}</span>
          </div>
        </div>
        <span className="vt-skill-circle-name">{name}</span>
      </motion.div>
    );
  };

  const LinearProgress = ({ skill, index }) => {
    const barRef = useRef(null);
    const isBarInView = useInView(barRef, { once: true });

    return (
      <motion.div
        ref={barRef}
        variants={itemVariants}
        className="vt-linear-skill"
        onMouseEnter={() => setHoveredSkill(skill.name)}
        onMouseLeave={() => setHoveredSkill(null)}
      >
        <div className="vt-linear-skill-header">
          <div className="vt-linear-skill-info">
            <span
              className="vt-linear-skill-dot"
              style={{ backgroundColor: skill.color }}
            />
            <span className="vt-linear-skill-name">{skill.name}</span>
            <span className="vt-linear-skill-icon">{skill.icon}</span>
          </div>
          <motion.span
            className="vt-linear-skill-badge"
            initial={{ opacity: 0, x: -10 }}
            animate={isBarInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5 + index * 0.1 }}
            style={{
              color: skill.color,
              borderColor: skill.color,
            }}
          >
            {skill.level}%
          </motion.span>
        </div>
        <div className="vt-linear-track">
          <motion.div
            className="vt-linear-fill"
            style={{ backgroundColor: skill.color }}
            initial={{ width: 0 }}
            animate={isBarInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.3 + index * 0.08,
            }}
          />
        </div>
      </motion.div>
    );
  };

  const currentCategory = skillCategories[activeCategory];
  const avgLevel = Math.round(
    currentCategory.skills.reduce((a, b) => a + b.level, 0) /
      currentCategory.skills.length
  );
  const maxLevel = Math.max(...currentCategory.skills.map((s) => s.level));

  return (
    <section 
      id="skills" 
      ref={sectionRef} 
      className={`vt-skills-section ${isDark ? "vt-skills-dark" : "vt-skills-light"}`}
    >
      {/* Top accent bar */}
      <div className="vt-skills-accent-bar" aria-hidden="true" />

      <div className="vt-skills-container">
        {/* ─── HEADER ─── */}
        <motion.div
          className="vt-skills-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="vt-skills-label">ALWAYS LEARNING</div>
          <h2 className="vt-skills-title">
            <span className="vt-title-bracket">[</span>
            <span className="vt-title-word">TECHNICAL</span>
            <span className="vt-title-accent"> ARSENAL</span>
            <span className="vt-title-bracket">]</span>
          </h2>
          <p className="vt-skills-subtitle">
            A curated collection of technologies and skills I've mastered through
            years of building, breaking, and optimizing.
          </p>
        </motion.div>

        {/* ─── CATEGORY TABS ─── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="vt-skills-tabs"
        >
          {skillCategories.map((category, idx) => (
            <motion.button
              key={category.id}
              variants={itemVariants}
              onClick={() => setActiveCategory(idx)}
              className={`vt-skills-tab ${
                activeCategory === idx ? "vt-tab-active" : "vt-tab-inactive"
              }`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={
                activeCategory === idx
                  ? {
                      borderColor: category.color,
                      boxShadow: `0 4px 16px ${category.color}30`,
                    }
                  : {}
              }
            >
              <span
                className="vt-tab-icon"
                style={{ color: activeCategory === idx ? category.color : "var(--vt-text-muted)" }}
              >
                {category.icon}
              </span>
              <span className="vt-tab-label">{category.title}</span>
              {activeCategory === idx && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="vt-tab-indicator"
                  style={{ background: category.color }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* ─── MAIN GRID ─── */}
        <div className="vt-skills-grid">
          {/* Left: Circular Progress */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="vt-skills-card"
            style={{ borderColor: currentCategory.color }}
          >
            <div
              className="vt-skills-card-accent"
              style={{ background: currentCategory.color }}
            />
            <div className="vt-skills-card-header">
              <div
                className="vt-skills-card-icon"
                style={{
                  background: currentCategory.color,
                  borderColor: currentCategory.color,
                }}
              >
                {currentCategory.icon}
              </div>
              <div className="vt-skills-card-title-group">
                <h3 className="vt-skills-card-title">
                  {currentCategory.title}
                </h3>
                <p className="vt-skills-card-count">
                  {String(currentCategory.skills.length).padStart(2, "0")}{" "}
                  TECHNOLOGIES
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="vt-circles-grid"
              >
                {currentCategory.skills.map((skill) => (
                  <CircularProgress
                    key={skill.name}
                    percentage={skill.level}
                    color={skill.color}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right: Linear Progress */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="vt-skills-card"
          >
            <div
              className="vt-skills-card-accent"
              style={{ background: currentCategory.color }}
            />
            <div className="vt-skills-card-header-alt">
              <div
                className="vt-skills-card-header-line"
                style={{ background: currentCategory.color }}
              />
              <h3 className="vt-skills-card-title">
                <span className="vt-title-bracket">[</span>
                PROFICIENCY BREAKDOWN
                <span className="vt-title-bracket">]</span>
              </h3>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="vt-linear-skills-list"
              >
                {currentCategory.skills.map((skill, idx) => (
                  <LinearProgress key={skill.name} skill={skill} index={idx} />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Stats Summary */}
            <div className="vt-skills-stats">
              {[
                {
                  label: "AVERAGE",
                  value: `${avgLevel}%`,
                  color: currentCategory.color,
                },
                {
                  label: "HIGHEST",
                  value: `${maxLevel}%`,
                  color: currentCategory.color,
                },
                {
                  label: "SKILLS",
                  value: String(currentCategory.skills.length).padStart(2, "0"),
                  color: currentCategory.color,
                },
              ].map((stat) => (
                <div key={stat.label} className="vt-skills-stat">
                  <div
                    className="vt-skills-stat-value"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="vt-skills-stat-label">{stat.label}</div>
                  <div
                    className="vt-skills-stat-line"
                    style={{ background: stat.color }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ─── SKILL CLOUD ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="vt-skills-cloud-section"
        >
          <div className="vt-cloud-header">
            <div className="vt-cloud-line" />
            <span className="vt-cloud-title">
              <span className="vt-title-bracket">[</span>
              ALL SKILLS
              <span className="vt-title-bracket">]</span>
            </span>
            <div className="vt-cloud-line" />
          </div>
          <div className="vt-skills-cloud">
            {skillCategories
              .flatMap((cat) => cat.skills)
              .map((skill, i) => (
                <motion.span
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.5 + i * 0.02,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -3,
                    borderColor: skill.color,
                  }}
                  className="vt-skill-tag"
                  style={{
                    fontSize: `${0.75 + skill.level / 180}rem`,
                    borderColor: skill.level > 80 ? skill.color : "var(--vt-border)",
                    color: skill.level > 80 ? skill.color : "var(--vt-text-muted)",
                    backgroundColor: skill.level > 80 ? `${skill.color}15` : "transparent",
                  }}
                >
                  <span className="vt-skill-tag-icon">{skill.icon}</span>
                  {skill.name}
                </motion.span>
              ))}
          </div>
        </motion.div>
      </div>

      {/* Corner Accent */}
      <div className="vt-skills-corner" aria-hidden="true" />
    </section>
  );
}

export default React.memo(SkillsSection);