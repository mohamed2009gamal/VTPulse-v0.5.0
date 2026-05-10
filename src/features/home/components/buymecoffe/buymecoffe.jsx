import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import "./Style.css";

const BuyMeCoffee = ({ isSection = false }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("stripe");
  const [selectedAmount, setSelectedAmount] = useState(5);
  const [hoveredTier, setHoveredTier] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const coffeeTiers = [
    { amount: 1, name: "ESPRESSO", emoji: "☕", desc: "QUICK BOOST" },
    { amount: 3, name: "COLD BREW", emoji: "🧊", desc: "SMOOTH SUPPORT" },
    { amount: 5, name: "LATTE", emoji: "🥛", desc: "CREAMY VIBES" },
    { amount: 7, name: "CAPPUCCINO", emoji: "☕", desc: "FROTHY FUEL" },
    { amount: 10, name: "FLAT WHITE", emoji: "⚪", desc: "BOLD & SMOOTH" },
    { amount: 15, name: "MACCHIATO", emoji: "🎯", desc: "MARKED PERFECT" },
    { amount: 20, name: "SUPREME", emoji: "👑", desc: "ULTIMATE FUEL" },
  ];

  const paymentMethods = {
    stripe: {
      name: "CREDIT CARD",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="4" width="22" height="16" rx="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      ),
      description: "VISA, MASTERCARD, APPLE PAY, GOOGLE PAY",
      action: "PAY SECURELY",
      badge: "INSTANT",
    },
    paypal: {
      name: "PAYPAL",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 11l5-5 5 5" />
          <path d="M7 17l5-5 5 5" />
        </svg>
      ),
      description: "FAST & SECURE PAYPAL CHECKOUT",
      action: "PAY WITH PAYPAL",
      badge: "POPULAR",
    },
    iban: {
      name: "BANK TRANSFER",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-6h6v6" />
        </svg>
      ),
      description: "DIRECT SEPA / IBAN TRANSFER",
      action: "COPY DETAILS",
      badge: "NO FEES",
      details: {
        accountHolder: "MOHAMED GAMAL",
        iban: "DE89 3704 0044 0532 0130 00",
        bic: "COBADEFFXXX",
        bank: "COMMERZBANK AG",
      },
    },
    crypto: {
      name: "CRYPTO",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .5 2.5 1.5" />
          <path d="M9.5 14.5c.5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5" />
          <line x1="12" y1="8" x2="12" y2="16" />
        </svg>
      ),
      description: "BTC, ETH, USDC VIA COINBASE COMMERCE",
      action: "PAY WITH CRYPTO",
      badge: "WEB3",
    },
  };

  const whyCards = [
    { icon: "☕", title: "KEEPS ME CAFFEINATED", desc: "FUELS 24/7 CODING MARATHONS AND CREATIVE BREAKTHROUGHS" },
    { icon: "🛠️", title: "COVERS TOOLS & HOSTING", desc: "HELPS MAINTAIN SERVERS, SUBSCRIPTIONS, AND DEV TOOLS" },
    { icon: "⚡", title: "FASTER FEATURES", desc: "MOTIVATES QUICKER DEVELOPMENT AND MORE UPDATES" },
    { icon: "🎯", title: "KEEPS IT REAL", desc: "SHOWS APPRECIATION FOR OPEN-SOURCE AND SIDE PROJECTS" },
  ];

  const faqs = [
    { q: "WHERE DOES THE MONEY GO?", a: "HOSTING SERVERS, DEVELOPMENT TOOLS, COFFEE, AND KEEPING PROJECTS RUNNING SMOOTHLY." },
    { q: "DO I GET ANYTHING IN RETURN?", a: "YES! YOUR APPRECIATION HELPS ME STAY MOTIVATED AND DELIVER BETTER WORK FASTER." },
    { q: "HOW OFTEN SHOULD I BUY?", a: "ONE-TIME IS PERFECT! BUT MONTHLY SUPPORTERS ARE THE REAL MVPS." },
    { q: "IS IT SECURE?", a: "100% SECURE! ALL PAYMENTS ARE PROCESSED BY TRUSTED PROVIDERS (STRIPE, PAYPAL)." },
  ];

  const handlePayment = () => {
    const method = paymentMethods[selectedPaymentMethod];

    if (selectedPaymentMethod === "iban") {
      navigator.clipboard.writeText(method.details.iban);
      setCopiedField("iban");
      setTimeout(() => setCopiedField(null), 2000);
      return;
    }

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    const currentCount = parseInt(localStorage.getItem("coffeeCount") || "0");
    localStorage.setItem("coffeeCount", currentCount + 1);
  };

  const handleCopyDetail = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const selectedTier = coffeeTiers.find(t => t.amount === selectedAmount) || coffeeTiers[2];
  const currentMethod = paymentMethods[selectedPaymentMethod];

  return (
    <section
      ref={sectionRef}
      className={`bmc-section ${isSection ? "bmc-as-section" : ""}`}
    >
      <div className="bmc-container">
        {/* ─── HERO HEADER ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bmc-hero"
        >
          <div className="bmc-hero-label">
            <span className="bmc-accent">//</span> SUPPORT THE WORK
          </div>

          <h2 className="bmc-hero-title">
            <span className="bmc-bracket">[</span>
            <span className="bmc-word">BUY ME A</span>
            <span className="bmc-highlight"> COFFEE</span>
            <span className="bmc-bracket">]</span>
          </h2>

          <p className="bmc-hero-subtitle">
            EVERY CUP FUELS OPEN-SOURCE PROJECTS, LATE-NIGHT DEBUGGING SESSIONS,
            AND THE NEXT BIG FEATURE. YOUR SUPPORT MEANS THE WORLD.
          </p>

          {/* Live Counter */}
          <motion.div
            className="bmc-counter-strip"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="bmc-counter-box">
              <span className="bmc-counter-num">
                {String(parseInt(localStorage.getItem("coffeeCount") || "0")).padStart(3, "0")}
              </span>
              <span className="bmc-counter-label">COFFEES</span>
            </div>
            <div className="bmc-counter-divider" />
            <div className="bmc-counter-box">
              <span className="bmc-counter-num bmc-num-green">012</span>
              <span className="bmc-counter-label">PROJECTS</span>
            </div>
            <div className="bmc-counter-divider" />
            <div className="bmc-counter-box">
              <span className="bmc-counter-num">100%</span>
              <span className="bmc-counter-label">GRATITUDE</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── WHY SUPPORT ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="bmc-why"
        >
          <div className="bmc-section-header">
            <span className="bmc-section-accent">//</span>
            <h3 className="bmc-section-title">WHY SUPPORT</h3>
          </div>

          <div className="bmc-why-grid">
            {whyCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + idx * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bmc-why-card"
              >
                <div className="bmc-why-icon">{card.icon}</div>
                <h4 className="bmc-why-title">{card.title}</h4>
                <p className="bmc-why-desc">{card.desc}</p>
                <div className="bmc-why-line" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ─── COFFEE TIERS ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="bmc-tiers"
        >
          <div className="bmc-section-header">
            <span className="bmc-section-accent">//</span>
            <h3 className="bmc-section-title">CHOOSE YOUR COFFEE</h3>
          </div>

          {/* Selected Tier Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAmount}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="bmc-selected-display"
            >
              <span className="bmc-selected-emoji">{selectedTier.emoji}</span>
              <div className="bmc-selected-info">
                <span className="bmc-selected-name">{selectedTier.name}</span>
                <span className="bmc-selected-desc">{selectedTier.desc}</span>
              </div>
              <span className="bmc-selected-amount">${selectedAmount}</span>
              <div className="bmc-selected-accent" />
            </motion.div>
          </AnimatePresence>

          <div className="bmc-tiers-grid">
            {coffeeTiers.map((tier, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + idx * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedAmount(tier.amount)}
                onMouseEnter={() => setHoveredTier(idx)}
                onMouseLeave={() => setHoveredTier(null)}
                className={`bmc-tier-card ${selectedAmount === tier.amount ? "bmc-tier-selected" : ""}`}
              >
                <span className="bmc-tier-emoji">{tier.emoji}</span>
                <span className="bmc-tier-name">{tier.name}</span>
                <span className="bmc-tier-amount">${tier.amount}</span>
                <span className="bmc-tier-desc">{tier.desc}</span>

                {selectedAmount === tier.amount && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bmc-tier-check"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ─── PAYMENT SECTION ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="bmc-payment"
        >
          <div className="bmc-section-header">
            <span className="bmc-section-accent">//</span>
            <h3 className="bmc-section-title">PAYMENT METHOD</h3>
          </div>

          <div className="bmc-payment-grid">
            {Object.entries(paymentMethods).map(([key, method]) => (
              <motion.button
                key={key}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPaymentMethod(key)}
                className={`bmc-payment-card ${selectedPaymentMethod === key ? "bmc-payment-active" : ""}`}
              >
                <div className="bmc-payment-header">
                  <div className="bmc-payment-icon-wrapper">
                    {method.icon}
                  </div>
                  <div className="bmc-payment-info">
                    <span className="bmc-payment-name">{method.name}</span>
                    <span className="bmc-payment-desc">{method.description}</span>
                  </div>
                  <span className="bmc-payment-badge">
                    {method.badge}
                  </span>
                </div>

                <AnimatePresence>
                  {selectedPaymentMethod === key && key === "iban" && method.details && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bmc-payment-expand"
                    >
                      <div className="bmc-iban-details">
                        {Object.entries(method.details).map(([field, value]) => (
                          <div key={field} className="bmc-iban-row">
                            <span className="bmc-iban-label">
                              {field.replace(/([A-Z])/g, " $1").toUpperCase()}
                            </span>
                            <button
                              className="bmc-iban-value"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopyDetail(value, field);
                              }}
                            >
                              {value}
                              {copiedField === field && (
                                <motion.span
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="bmc-copied-badge"
                                >
                                  COPIED!
                                </motion.span>
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </div>

          {/* Pay Button */}
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePayment}
            className="bmc-pay-button"
          >
            <span className="bmc-pay-icon">☕</span>
            <span className="bmc-pay-text">{currentMethod.action}</span>
            <span className="bmc-pay-amount">${selectedAmount}</span>
          </motion.button>

          <p className="bmc-pay-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            SECURE {selectedPaymentMethod === "iban" ? "BANK TRANSFER" : "ENCRYPTED"} PAYMENT. NO DATA STORED.
          </p>
        </motion.div>

        {/* ─── FAQ ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="bmc-faq"
        >
          <div className="bmc-section-header">
            <span className="bmc-section-accent">//</span>
            <h3 className="bmc-section-title">QUESTIONS</h3>
          </div>

          <div className="bmc-faq-grid">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + idx * 0.08, duration: 0.4 }}
                className={`bmc-faq-item ${openFaq === idx ? "bmc-faq-open" : ""}`}
              >
                <button
                  className="bmc-faq-question"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <motion.svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={{ rotate: openFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bmc-faq-answer"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ─── SUCCESS TOAST ─── */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 50, x: "-50%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bmc-success-toast"
          >
            <div className="bmc-success-accent" />
            <div className="bmc-success-icon">🎉</div>
            <div className="bmc-success-content">
              <span className="bmc-success-title">THANK YOU!</span>
              <span className="bmc-success-text">
                YOUR ${selectedAmount} {selectedTier.name} IS BREWING!
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BuyMeCoffee;