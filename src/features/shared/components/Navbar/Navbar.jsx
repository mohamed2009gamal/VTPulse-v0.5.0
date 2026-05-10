import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../contexts/ThemeContext";
import { useChat } from "../../../../contexts/ChatContext";
import VtPulseLogo from "../VtPulseLogo/VtPulseLogo";
import "./Style.css";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState("en");
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const { toggleChat } = useChat();
  const isDark = theme === "dark";

  const rafRef = useRef(null);
  const lastScrollRef = useRef(0);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      if (Math.abs(scrollY - lastScrollRef.current) > 1 || progress !== scrollProgress) {
        lastScrollRef.current = scrollY;
        setIsScrolled(scrollY > 10);
        setScrollProgress(progress);
      }
    });
  }, [scrollProgress]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "SKILLS", href: "/skills" },
    { label: "BLOGS", href: "/Blogs" },
    { label: "CONTACT", href: "/ContactUs" },
  ];

  const socials = [
    { icon: "GH", url: "https://github.com", label: "GITHUB" },
    { icon: "TW", url: "https://twitter.com", label: "TWITTER" },
    { icon: "LI", url: "https://linkedin.com", label: "LINKEDIN" },
  ];

  const languages = [
    { code: "en", label: "EN" },
    { code: "tr", label: "TR" },
    { code: "fr", label: "FR" },
  ];

  const handleMenuToggle = useCallback(() => setIsMenuOpen(prev => !prev), []);
  const handleMenuClose = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      <header
        className={`vt-navbar ${isScrolled ? "vt-navbar-scrolled" : ""} ${
          isDark ? "vt-navbar-dark" : "vt-navbar-light"
        }`}
      >
        {/* Scroll progress bar — blue to red */}
        <div className="vt-navbar-progress-track">
          <div
            className="vt-navbar-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className="vt-navbar-shell">
          {/* Logo */}
          <a href="/" className="vt-navbar-brand" aria-label="Home">
            <VtPulseLogo theme={theme} />
          </a>

          {/* Desktop Nav */}
          <nav className="vt-navbar-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="vt-navbar-link"
              >
                <span className="vt-nav-bracket" aria-hidden="true">[</span>
                <span className="vt-nav-label">{item.label}</span>
                <span className="vt-nav-bracket" aria-hidden="true">]</span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="vt-navbar-actions">
            {/* Language */}
            <div className="vt-navbar-lang">
              <select
                className="vt-lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Select language"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
              <span className="vt-lang-arrow" aria-hidden="true">↓</span>
            </div>

            {/* Theme toggle */}
            <button
              className="vt-navbar-btn vt-theme-btn"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "LIGHT MODE" : "DARK MODE"}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
                </svg>
              )}
            </button>

            {/* Socials */}
            <div className="vt-navbar-socials" aria-label="Social links">
              {socials.map((social) => (
                <a
                  key={social.icon}
                  href={social.url}
                  className="vt-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Chat toggle */}
            <button
              className="vt-navbar-btn vt-chat-btn"
              onClick={toggleChat}
              aria-label="Toggle AI Chat"
              title="AI ASSISTANT"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </button>

            {/* Hamburger */}
            <button
              className={`vt-hamburger ${isMenuOpen ? "vt-hamburger-open" : ""}`}
              onClick={handleMenuToggle}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="vt-mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleMenuClose}
          >
            <motion.div
              className="vt-mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Accent bar — blue to red */}
              <div className="vt-mobile-accent" aria-hidden="true" />

              {/* Close button */}
              <button
                className="vt-mobile-close"
                onClick={handleMenuClose}
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>

              {/* Mobile Nav Links */}
              <nav className="vt-mobile-nav" aria-label="Mobile navigation">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className="vt-mobile-link"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onClick={handleMenuClose}
                  >
                    <span className="vt-mobile-link-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="vt-mobile-link-text">{item.label}</span>
                    <span className="vt-mobile-link-arrow" aria-hidden="true">→</span>
                  </motion.a>
                ))}
              </nav>

              {/* Mobile Actions */}
              <div className="vt-mobile-actions">
                {/* Language */}
                <div className="vt-mobile-lang">
                  <span className="vt-mobile-label">LANGUAGE</span>
                  <div className="vt-mobile-lang-options">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        className={`vt-mobile-lang-btn ${
                          language === lang.code ? "vt-mobile-lang-on" : ""
                        }`}
                        onClick={() => setLanguage(lang.code)}
                        aria-pressed={language === lang.code}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme */}
                <button
                  className="vt-mobile-theme-btn"
                  onClick={toggleTheme}
                >
                  <span className="vt-mobile-label">THEME</span>
                  <span className="vt-mobile-theme-value">
                    {isDark ? "LIGHT MODE" : "DARK MODE"}
                  </span>
                </button>

                {/* Chat */}
                <button
                  className="vt-mobile-chat-btn"
                  onClick={() => {
                    toggleChat();
                    handleMenuClose();
                  }}
                >
                  <span className="vt-mobile-label">AI ASSISTANT</span>
                  <span className="vt-mobile-chat-value">OPEN CHAT</span>
                </button>
              </div>

              {/* Mobile Socials */}
              <div className="vt-mobile-socials" aria-label="Social links">
                {socials.map((social) => (
                  <a
                    key={social.icon}
                    href={social.url}
                    className="vt-mobile-social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default React.memo(Navbar);