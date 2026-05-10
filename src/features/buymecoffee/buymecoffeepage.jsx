import React, { useState, useEffect } from "react";
import "./Style.css";
// import BuyMeCoffeeSection from "./BuyMeCoffeeSection";

const BuyMeCoffeePage = () => {
  const [coffeeCount, setCoffeeCount] = useState(0);

  useEffect(() => {
    // Animate coffee counter
    const animateCounter = () => {
      const stored = localStorage.getItem("coffeeCount") || "0";
      setCoffeeCount(parseInt(stored));
    };
    animateCounter();
  }, []);

  return (
    <div className="buy-me-coffee-page">
      {/* Hero Section */}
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
            <span className="title-fuel">FUEL</span>
            <span className="title-my">MY</span>
            <span className="coffee-icon">☕</span>
          </h1>

          <p className="hero-subtitle">
            Every cup of coffee fuels late-night coding sessions and helps bring your ideas to life
          </p>

          <div className="hero-counter">
            <div className="counter-number" id="coffeeCounter">{coffeeCount}</div>
            <p className="counter-label">coffees bought so far</p>
          </div>
        </div>
      </section>

      {/* Main Section Component */}
      {/* <BuyMeCoffeeSection /> */}

      {/* Footer CTA */}
      <section className="footer-cta">
        <h2>Thanks for the support! ☕</h2>
        <p>Your coffee fuels innovation and keeps this developer caffeinated</p>
      </section>
    </div>
  );
};

export default BuyMeCoffeePage;