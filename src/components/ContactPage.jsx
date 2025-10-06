import React from "react";
import "./ContactPage.css";

const ContactPage = () => (
  <div className="contact-wrapper">
    <div className="contact-image-section">
      <img
        src="/images/contact.webp" 
        alt="Mental health professional"
      />
    </div>
    <div className="contact-form-section">
      <h2>Want to change your life for better ?</h2>
      <p>I'll get in touch with you to schedule an appointment for you.</p>
      <div className="contact-details">
        <span>📧 abc@gmail.com</span>
        <span>📞 +91 0000000000</span>
      </div>
      <form>
        <input type="text" placeholder="Your name here" required />
        <input type="email" placeholder="Your email here" required />
        <textarea placeholder="Please, briefly describe your issue" rows={4}></textarea>
        <button type="submit">Send message</button>
      </form>
    </div>
  </div>
);

export default ContactPage;
