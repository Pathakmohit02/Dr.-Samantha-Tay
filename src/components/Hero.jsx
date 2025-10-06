import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Discover the strength within to build a brighter tomorrow.</h1>
        <button>Schedule a session</button>
      </div>

    
      <div className="fixed-social-icons">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <img 
            src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg" 
            alt="Facebook" 
            width="24" 
            height="24" 
            style={{ display: "block" }} 
          />
        </a>
        <a href="https://wa.me" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <img 
            src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/whatsapp.svg" 
            alt="WhatsApp" 
            width="24" 
            height="24"
            style={{ display: "block" }} 
          />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <img 
            src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg" 
            alt="LinkedIn" 
            width="24" 
            height="24"
            style={{ display: "block" }} 
          />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <img 
            src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/twitter.svg" 
            alt="Twitter" 
            width="24" 
            height="24"
            style={{ display: "block" }} 
          />
        </a>
      </div>
    </section>
  );
};

export default Hero;




