import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [dropdown, setDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((open) => !open);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-left">
        <img className="logo-img" src="/images/logo.webp" alt="Therapy Mind" />
        <span className="logo-subtitle">
          Counselling & Psychological Services
        </span>
      </div>

      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <ul className="nav-links desktop-nav">
        <li><a href="#about">About us</a></li>
        <li><a href="#corporate">Corporate Outreach</a></li>
        <li><a href="#psychotherapy">Psychotherapy & counselling services</a></li>
        <li className="dropdown-parent"
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}>
          <span className="dropdown-link">More ▾</span>
          {dropdown && (
            <ul className="dropdown-menu">
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#eap">Employee Assistance Program (EAP)</a></li>
            </ul>
          )}
        </li>
      </ul>
      <button className="contact-btn desktop-nav">CONTACT US</button>

      {menuOpen && (
        <div className="mobile-overlay">
          <div className="mobile-header">
            <img className="logo-img" src="/images/logo.webp" alt="Therapy Mind" />
            <span className="logo-subtitle">
              Counselling & Psychological Services
            </span>
            <span className="close-icon" onClick={toggleMenu}>&times;</span>
          </div>
          <ul className="nav-links nav-active">
            <li><a href="#about" onClick={toggleMenu}>About us</a></li>
            <li><a href="#corporate" onClick={toggleMenu}>Corporate Outreach</a></li>
            <li><a href="#psychotherapy" onClick={toggleMenu}>Psychotherapy & counselling services</a></li>
            <li><a href="#testimonials" onClick={toggleMenu}>Testimonials</a></li>
            <li><a href="#blog" onClick={toggleMenu}>Blog</a></li>
            <li><a href="#faq" onClick={toggleMenu}>FAQ</a></li>
            <li><a href="#eap" onClick={toggleMenu}>Employee Assistance Program (EAP)</a></li>
            <li><button className="contact-btn" onClick={toggleMenu}>CONTACT US</button></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


