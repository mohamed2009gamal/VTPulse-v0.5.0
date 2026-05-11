import { useEffect, useState } from "react";
import { useLoading } from "../../contexts/LoadingContext";

// Global loader handled in App.jsx

// components
import Header from "../shared/components/Navbar/Navbar";
import Cookies from "../shared/components/CookiesSection/CookiesSection";
import BackToTopButton from "../shared/components/BackToTop/BackToTopButtonSection";
import Footer from "../shared/components/Footer/Footer";
import ThemeToggle from "../shared/components/ThemeToggle/ThemeToggle";

// styles
import "./Style.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    phone: "",
    message: "",
    privacy: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);
  const { startLoading, stopLoading } = useLoading();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      alert("Email and message are required.");
      return;
    }
    if (!formData.privacy) {
      alert("Please agree to the privacy policy.");
      return;
    }

    startLoading();
    try {
      const {
        REACT_APP_EMAILJS_SERVICE_ID,
        REACT_APP_EMAILJS_TEMPLATE_ID,
        REACT_APP_EMAILJS_PUBLIC_KEY,
        REACT_APP_USE_EMAILJS
      } = process.env;

      const useEmailJS = String(REACT_APP_USE_EMAILJS).toLowerCase() === 'true';

      if (useEmailJS) {
        if (!REACT_APP_EMAILJS_SERVICE_ID || !REACT_APP_EMAILJS_TEMPLATE_ID || !REACT_APP_EMAILJS_PUBLIC_KEY) {
          throw new Error(
            'EmailJS is enabled but not configured. Set REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, and REACT_APP_EMAILJS_PUBLIC_KEY.'
          );
        }

        const emailjs = await import('@emailjs/browser');

        const templateParams = {
          firstName: formData.firstName || '',
          lastName: formData.lastName || '',
          company: formData.company || '',
          phone: formData.phone || '',
          email: formData.email,
          message: formData.message,
          privacy: formData.privacy ? 'Yes' : 'No'
        };

        await emailjs.send(
          REACT_APP_EMAILJS_SERVICE_ID,
          REACT_APP_EMAILJS_TEMPLATE_ID,
          templateParams,
          REACT_APP_EMAILJS_PUBLIC_KEY
        );

        // Notify backend to save message but skip backend email sending (EmailJS already sent it)
        await fetch(`/api/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, sendEmail: false }),
        });
      } else {
        // EmailJS disabled: post to backend and allow backend to send email (if configured there)
        await fetch(`/api/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, sendEmail: true }),
        });
      }

      setSubmitted(true);
      setFormData({ firstName: "", lastName: "", company: "", email: "", phone: "", message: "", privacy: false });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error("Error sending message:", err);
      alert(err?.message || "Error sending message. Please try again.");
    } finally {
      stopLoading();
    }
  };

  return (
    <section className="vt-cf-shell">
      {/* Background grid lines */}
      <div className="vt-cf-grid" aria-hidden="true" />

      <div className="vt-cf-wrapper">
        {/* ── LEFT PANEL ── */}
        <aside className="vt-cf-info">
          <div className="vt-cf-info__tag">// CONTACT</div>
          <h2 className="vt-cf-info__heading">
            Get in<br />
            <span className="vt-cf-info__heading--accent">touch.</span>
          </h2>

          <div className="vt-cf-info__divider" />

          <ul className="vt-cf-info__list">
            <li>
              <span className="vt-cf-info__icon vt-cf-info__icon--accent">
                <i className="fas fa-map-marker-alt" />
              </span>
              <span>123 Developer Lane,<br />Code City, Earth</span>
            </li>
            <li>
              <span className="vt-cf-info__icon vt-cf-info__icon--primary">
                <i className="fas fa-envelope" />
              </span>
              <span>support@example.com</span>
            </li>
            <li>
              <span className="vt-cf-info__icon vt-cf-info__icon--accent">
                <i className="fas fa-phone" />
              </span>
              <span>+1 (555) 123‑4567</span>
            </li>
            <li>
              <span className="vt-cf-info__icon vt-cf-info__icon--primary">
                <i className="fas fa-clock" />
              </span>
              <span>Mon – Fri &nbsp;9am – 5pm</span>
            </li>
          </ul>

          <div className="vt-cf-info__divider" />

          <div className="vt-cf-socials">
            <button type="button" className="vt-cf-socials__btn" aria-label="GitHub">
              <i className="fab fa-github" />
            </button>
            <button type="button" className="vt-cf-socials__btn" aria-label="Twitter">
              <i className="fab fa-twitter" />
            </button>
            <button type="button" className="vt-cf-socials__btn" aria-label="LinkedIn">
              <i className="fab fa-linkedin" />
            </button>
          </div>

          {/* decorative corner bracket */}
          <div className="vt-cf-info__bracket" aria-hidden="true">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 80 L0 0 L80 0" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </aside>

        {/* ── RIGHT PANEL ── */}
        <div className="vt-cf-form-panel">
          <div className="vt-cf-form-panel__header">
            <span className="vt-cf-form-panel__label">// TRANSMISSION</span>
            <div className="vt-cf-form-panel__bars" aria-hidden="true">
              <span /><span /><span />
            </div>
          </div>

          {submitted && (
            <div className="vt-cf-success" role="alert">
              <i className="fas fa-check-circle" />
              &nbsp; Message transmitted successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Row: First + Last */}
            <div className="vt-cf-row">
              <div className={`vt-cf-field ${focused === "firstName" || formData.firstName ? "vt-cf-field--active" : ""}`}>
                <input
                  required
                  autoComplete="off"
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  onFocus={() => setFocused("firstName")}
                  onBlur={() => setFocused(null)}
                />
                <label htmlFor="firstName">First Name</label>
                <span className="vt-cf-field__line" />
              </div>
              <div className={`vt-cf-field ${focused === "lastName" || formData.lastName ? "vt-cf-field--active" : ""}`}>
                <input
                  autoComplete="off"
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  onFocus={() => setFocused("lastName")}
                  onBlur={() => setFocused(null)}
                />
                <label htmlFor="lastName">Last Name</label>
                <span className="vt-cf-field__line" />
              </div>
            </div>

            {/* Company */}
            <div className={`vt-cf-field ${focused === "company" || formData.company ? "vt-cf-field--active" : ""}`}>
              <input
                autoComplete="off"
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                onFocus={() => setFocused("company")}
                onBlur={() => setFocused(null)}
              />
              <label htmlFor="company">Company</label>
              <span className="vt-cf-field__line" />
            </div>

            {/* Email */}
            <div className={`vt-cf-field ${focused === "email" || formData.email ? "vt-cf-field--active" : ""}`}>
              <input
                required
                autoComplete="off"
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
              />
              <label htmlFor="email">
                Email <span className="vt-cf-field__req">*</span>
              </label>
              <span className="vt-cf-field__line" />
            </div>

            {/* Phone */}
            <div className={`vt-cf-field ${focused === "phone" || formData.phone ? "vt-cf-field--active" : ""}`}>
              <input
                autoComplete="off"
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onFocus={() => setFocused("phone")}
                onBlur={() => setFocused(null)}
              />
              <label htmlFor="phone">Phone</label>
              <span className="vt-cf-field__line" />
            </div>

            {/* Message */}
            <div className={`vt-cf-field vt-cf-field--textarea ${focused === "message" || formData.message ? "vt-cf-field--active" : ""}`}>
              <textarea
                required
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
              />
              <label htmlFor="message">
                Message <span className="vt-cf-field__req">*</span>
              </label>
              <span className="vt-cf-field__line" />
            </div>

            {/* Privacy checkbox */}
            <label className="vt-cf-checkbox">
              <input
                type="checkbox"
                name="privacy"
                checked={formData.privacy}
                onChange={handleChange}
              />
              <span className="vt-cf-checkbox__box" />
              <span className="vt-cf-checkbox__text">
                I agree to the <a href="/privacy">privacy policy</a>.
              </span>
            </label>

            {/* Submit */}
            <button type="submit" className="vt-cf-submit">
              <span className="vt-cf-submit__text">
                {submitted ? "Sent!" : "Send Message"}
              </span>
              <span className="vt-cf-submit__icon" aria-hidden="true">
                <i className={submitted ? "fas fa-check" : "fas fa-arrow-right"} />
              </span>
              <span className="vt-cf-submit__glow" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default function ContactUs() {
  return (
    <div className="vt-page-shell vt-contact-page">
      <title>Contact Us | VTPULSE</title>
      <Header />
      <ContactForm />
      <Footer />
    </div>
  );
}