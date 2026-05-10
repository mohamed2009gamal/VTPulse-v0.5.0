import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";

import Loader from '../shared/components/AIChat/AIbotSection';
import VtPulseLogo from '../shared/components/VtPulseLogo/VtPulseLogo';

import './Style.css';

import Navbar from '../shared/components/Navbar/Navbar';
import Footer from '../shared/components/Footer/Footer';
import BackToTopButton from '../shared/components/BackToTop/BackToTopButtonSection';

function Header() {
    useEffect(() => {
        const header = document.getElementById("vt-header");
        const checkbox = document.getElementById("vt-checkbox");
        const navLinks = document.querySelector(".vt-nav-links");

        const toggleMenu = () => {
            if (checkbox.checked) {
                navLinks.classList.add("vt-show");
            } else {
                navLinks.classList.remove("vt-show");
            }
        };

        const handleScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add("vt-scrolled");
            } else {
                header.classList.remove("vt-scrolled");
            }
        };

        checkbox.addEventListener("change", toggleMenu);
        window.addEventListener("scroll", handleScroll);

        return () => {
            checkbox.removeEventListener("change", toggleMenu);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header id="vt-header" className="vt-header">
            <VtPulseLogo device="PC" place="Navbar" variant="m1" />

            <nav>
                <input type="checkbox" id="vt-checkbox" />
                <label htmlFor="vt-checkbox" className="vt-toggle">
                    <div className="vt-bars" id="vt-bar1"></div>
                    <div className="vt-bars" id="vt-bar2"></div>
                    <div className="vt-bars" id="vt-bar3"></div>
                </label>

                <ul className="vt-nav-links">
                    <li><a href="/">Home</a></li>
                    <li><a href="#about">About Us</a></li>
                    <li><a href="/ContactUs">Contact</a></li>
                    <li><a href="#blog">Blog</a></li>
                    <li><span className='vt-active'>Invalid link</span></li>
                    <li>
                        <a href="https://github.com/mohamed2009gamal" target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-github" /> GitHub
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

function Card() {
    return (
        <div className="vt-page-not-found-container">
            <div className="vt-error-card-container">
                <div className="vt-error-card">
                    <p className="vt-error-message">Page Not Found</p>
                    <div className="vt-error-title">
                        <div className="vt-error-item">
                            <span aria-hidden="true">4O4</span>
                            <span aria-hidden="true" className="vt-error-glitch">4O4</span>
                            <span aria-hidden="true" className="vt-error-glitch vt-error-glitch--secondary">4O4</span>
                        </div>
                        <div className="vt-error-item">
                            <span aria-hidden="true">Error</span>
                            <span aria-hidden="true" className="vt-error-glitch">Error</span>
                            <span aria-hidden="true" className="vt-error-glitch vt-error-glitch--secondary">Error</span>
                        </div>
                    </div>
                    <div className="vt-error-description">
                        <div className="vt-error-text">
                            The requested page could not be found. Go to{' '}
                            <Link to="/" className="vt-home-link">
                                Home Page
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function PageNotFound() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Loader />;
    }
    return (
        <div className="vt-page-shell">
            <title>Invalid Link | VTPULSE</title>
            <Navbar />
            <Card />
            <Footer />
        </div>
    );
}