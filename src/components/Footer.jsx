    import React from "react";
    import "./Footer.css";

    const Footer = () => {
    return (
        <footer className="footer" id="contact">
        <div className="footer-main">
            <div className="footer-logo-section">
            <img
                src="/images/logo.webp"
                alt="Therapy Mind"
                className="footer-logo-img"
            />
            <div className="footer-logo-subtitle">
                Counselling & Psychological Services
            </div>
            </div>
            <ul className="footer-links">
            <li><a href="#about">About us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#appointment">Book an appointment</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact us</a></li>
            </ul>
            <a
            className="footer-whatsapp"
            href="https://wa.me/your-number"
            target="_blank"
            rel="noopener noreferrer"
            >
            <img
                src="/images/whats app.jpeg"
                alt="WhatsApp"
                className="footer-whatsapp-icon"
            />
            </a>
        </div>
        </footer>
    );
    };

    export default Footer;



