import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-photo-wrapper">
          <img
            src="/images/display.png"
            alt="Dr. Samantha Tay"
            className="about-photo"
          />
          <div className="about-photo-footer">
            <div className="about-doctor-name">Dr. Samantha Tay</div>
            <div className="about-photo-btn-group">
              <button className="about-btn">Learn More</button>
              <button className="about-btn about-btn-secondary">Contact us</button>
            </div>
          </div>
        </div>
        <div className="about-content">
          <h2>The Therapy Mind </h2>
          <p>
            The Therapy Mind Psychology Clinic, led by Dr. Samantha Tay and her esteemed team of psychologists, psychotherapists, and counselors, offers a comprehensive range of services to support both individuals and corporate companies in their psychological well-being and personal growth. With a focus on providing exceptional care and support, our clinic creates a safe and nurturing environment for clients to explore their concerns and work towards personal counselling, psychological treatment and personal career / corporate development.
          </p>
          <p>
            For individuals, we offer a wide range of therapeutic treatment and assessment services, including individual counseling, psychotherapy, and psychological assessments. Our team is experienced in utilizing various therapeutic modalities, such as CBT, EMDR, REBT, and Hypnotherapy, to effectively address conditions such as Depression, PTSD, OCD, Panic attacks, and other psychological disorders. We are dedicated to empowering individuals to tap into their unique abilities and strengths, enabling them to achieve personal growth and fulfillment.
          </p>
          <p>
            In addition to our individual services, we also provide corporate companies with an Employee Assistance Program (EAP). Our EAP offers confidential counseling, psychotherapy, and crisis support to employees, helping them navigate personal and work-related challenges. We understand the importance of employee well-being in organizational performance, and our EAP is designed to support both the mental health of employees and the overall success of the company. Our corporate coaching services further enhance the professional development and well-being of employees, ensuring a holistic approach to their growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;




