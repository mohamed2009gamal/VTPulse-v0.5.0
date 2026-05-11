import React, { useState, useEffect } from "react";
import "./Style.css";

const BuyMeCoffeePage = () => {
  const [coffeeCount, setCoffeeCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDarkMode(savedTheme === "dark" || (!savedTheme && prefersDark));

    const stored = localStorage.getItem("coffeeCount") || "0";
    setCoffeeCount(parseInt(stored));
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <div className={`buy-me-coffee-page ${isDarkMode ? "dark-mode" : "light-mode"}`}>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {isDarkMode ? "☀️" : "🌙"}
      </button>

      {/* Thank You Hero */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="coffee-bean coffee-bean-1"></div>
          <div className="coffee-bean coffee-bean-2"></div>
          <div className="coffee-bean coffee-bean-3"></div>
        </div>

        <div className="hero-content">
          <div className="hero-lines">
            <div className="line line-top"></div>
            <div className="line line-bottom"></div>
          </div>

          <h1 className="hero-title">
            <span className="title-thank">THANK</span>
            <span className="title-you">YOU</span>
            <span className="coffee-icon">☕</span>
          </h1>

          <p className="hero-subtitle">
            Your coffee means the world to me. It fuels the late-night coding sessions that bring your ideas to life.
          </p>

          <div className="hero-counter">
            <div className="counter-number" id="coffeeCounter">{coffeeCount}</div>
            <p className="counter-label">coffees received with gratitude</p>
          </div>
        </div>
      </section>

      {/* Appreciation Section */}
      <section className="appreciation-section">
        <div className="appreciation-card">
          <div className="card-icon">💙</div>
          <h3>Your Support Matters</h3>
          <p>Every contribution helps me stay focused and keep building tools that make a difference.</p>
        </div>

        <div className="appreciation-card">
          <div className="card-icon">🚀</div>
          <h3>What's Next</h3>
          <p>I'm already working on new features and improvements inspired by supporters like you.</p>
        </div>

        <div className="appreciation-card">
          <div className="card-icon">🤝</div>
          <h3>Stay Connected</h3>
          <p>Follow along for updates. You're now part of this journey.</p>
        </div>
      </section>

      {/* Footer */}
      <section className="footer-cta">
        <h2>Cheers to you! ☕</h2>
        <p>Your generosity keeps the code flowing and the ideas growing</p>
      </section>
    </div>
  );
};

export default BuyMeCoffeePage;