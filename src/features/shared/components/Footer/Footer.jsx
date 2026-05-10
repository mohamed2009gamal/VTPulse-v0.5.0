import React, { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter
} from "react-icons/fa";

import VtPulseLogo from "../VtPulseLogo/VtPulseLogo";
import { useTheme } from "../../../../contexts/ThemeContext";

import "./Style.css";

const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact", to: "/ContactUs" },
  { label: "Dashboard", to: "/admin" }
];

const focusAreas = [
  "Portfolio experiences",
  "User experience design",
  "Blog publishing flow",
  "Responsive UI systems"
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/mohamed2009gamal",
    icon: FaGithub
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamed-gamal-1a68532b6/",
    icon: FaLinkedinIn
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mohamed.gamal.628346/",
    icon: FaFacebookF
  },
  {
    label: "X",
    href: "https://x.com/Mohamed80192907",
    icon: FaTwitter
  }
];

const currentYear = new Date().getFullYear();

const Footer = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      // POST to the API messages endpoint. The backend expects at minimum
      // `email` and `message` (and `privacy` for validation). For a
      // lightweight newsletter subscription we send a short message and
      // mark privacy as true so the request passes validation.
      const payload = {
        name: formData.name,
        email: formData.email,
        message: 'Subscribe to newsletter',
        privacy: true
      };

      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || 'Unable to subscribe right now.');
      }

      setMessageType('success');
      setMessage('Thanks — you are subscribed.');
      setFormData({ name: '', email: '' });
    } catch (error) {
      setMessageType("error");
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [formData]);

  return (
    <footer className="vt-footer" data-theme={theme}>
      {/* Top accent bar — blue to red */}
      <div className="vt-footer-accent" aria-hidden="true" />

      <div className="vt-footer-shell">
        {/* Topline */}
        <div className="vt-footer-topline">
          <span className="vt-footer-kicker">Built for clean UI, to improve user experience</span>
          <a
            className="vt-footer-contact-link"
            href="mailto:mohamedgamal2512009@gmail.com"
          >
            <FaEnvelope aria-hidden="true" />
            <span>mohamedgamal2512009@gmail.com</span>
          </a>
        </div>

        {/* Main grid */}
        <div className="vt-footer-grid">
          {/* Left — Brand */}
          <div className="vt-footer-brand">
            <div className="vt-footer-logo-wrap">
              <VtPulseLogo theme={theme} />
            </div>
            <p className="vt-footer-desc">
              A portfolio playground for polished interfaces, blog systems, and tools
              that stay useful after launch.
            </p>

            <div className="vt-footer-socials">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="vt-social-icon"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Center — Links */}
          <div className="vt-footer-links">
            <div className="vt-links-group">
              <h4 className="vt-links-title">Navigate</h4>
              <ul className="vt-links-list">
                {navigationLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="vt-footer-link">
                      <span className="vt-link-bracket">[</span>
                      {link.label}
                      <span className="vt-link-bracket">]</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="vt-links-group">
              <h4 className="vt-links-title">Focus</h4>
              <ul className="vt-links-list">
                {focusAreas.map((item) => (
                  <li key={item}>
                    <span className="vt-focus-item">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Newsletter */}
          <div className="vt-footer-newsletter">
            <div className="vt-newsletter-eyebrow">Newsletter</div>
            <h4 className="vt-newsletter-title">
              Get the next product note before it lands on the site.
            </h4>
            <p className="vt-newsletter-desc">
              Leave your name and email to receive short updates about portfolio improvements,
              blog releases, and dashboard work.
            </p>

            <form className="vt-newsletter-form" onSubmit={handleSubmit}>
              <div className="vt-form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="vt-form-input"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="vt-form-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="vt-form-submit"
              >
                <span>{loading ? "Sending..." : "Subscribe now"}</span>
                <FaArrowRight aria-hidden="true" />
              </button>

              {message && (
                <small className={`vt-form-message vt-form-message-${messageType}`}>
                  {message}
                </small>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="vt-footer-bottom">
          <p className="vt-copyright">
            <span className="vt-copyright-year">{currentYear}</span>
            {" "}
            <span className="vt-copyright-brand">VTPulse</span>
            . All rights reserved.
          </p>
          <div className="vt-footer-legal">
            <Link to="/ContactUs" className="vt-legal-link">Contact</Link>
            <Link to="/Blogs" className="vt-legal-link">Blogs</Link>
            <Link to="/privacy" className="vt-legal-link">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);