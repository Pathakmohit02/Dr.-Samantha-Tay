    import React from "react";
    import "./OurServices.css";

    const services = [
    "Psychotherapy",
    "Counseling",
    "Trauma counseling",
    "rTMS Therapy sessions",
    "Cognitive-behavioral therapy (CBT)/EMDR/Hypnotherapy",
    "PTSD/OCD/Panic attack/Anxiety Disorder",
    "Family therapy",
    "Couples counseling",
    "Child psychology",
    "Adolescent counseling",
    "Addiction counseling",
    "Anxiety and depression treatment",
    "Stress management",
    "Anger management",
    "Grief counseling",
    "Relationship counseling",
    "Self-esteem and confidence building",
    "Mindfulness and meditation",
    "Career counseling",
    "Personal growth and development",
    ];

    export default function OurServices() {
    const mid = Math.ceil(services.length / 2);
    const col1 = services.slice(0, mid);
    const col2 = services.slice(mid);

    return (
        <div className="services-container">
        <div className="services-image" aria-label="Therapy session" />
        <div className="services-content">
            <h1 className="services-title">Our Services</h1>
            <p className="services-intro">
            Our team of experts specializes in psychology and counseling, offering a wide range of services and expertise in the following areas:
            </p>
            <div className="services-columns">

                <ul className="services-list">
    {col1.map((service, idx) => (
        <li key={idx}><span>{service}</span></li>
    ))}
    </ul>
    <ul className="services-list">
    {col2.map((service, idx) => (
        <li key={mid + idx}><span>{service}</span></li>
    ))}   
    </ul>

            </div>
            <p className="services-description">
            Our team is highly trained and experienced in various therapeutic approaches, ensuring that we can meet the unique needs of each client. Whether seeking individual counseling, couples therapy, or specialized treatment, we are here to support you on your journey towards improved mental health and well-being.
            </p>
        </div>
        </div>
    );
    }


