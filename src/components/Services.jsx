    import React from "react";
    import "./Services.css";

    const cards = [
    {
        title: "Child & Adult Counseling",
        img: "/images/child.png", 
        desc: "Personalized sessions to help you navigate stress, anxiety, and depression."
    },
    {
        title: "Individual & Couple Psychotherapy",
        img: "/images/individual.png",
        desc: "Guided mindfulness and meditation techniques to bring calm to your daily life."
    },
    {
        title: "Employee Assistance Program (EAP)",
        img: "/images/eap.png",
        desc: "Join a caring community to share, listen, and grow together."
    }
    ];

    const Services = () => {
    return (
        <section id="services" className="services">
        <h2>Services</h2>
        <div className="services-subtitle">
            It's my goal to create a comfortable, safe environment<br />
            where we'll work together to achieve your goals
        </div>
        <div className="service-cards">
            {cards.map(({ title, desc, img }, idx) => (
            <div className="card" key={idx}>
                <div
                className="card-img"
                style={{
                    backgroundImage: `url('${img}')`
                }}
                ></div>
                <h3>{title}</h3>
                <p>{desc}</p>
            </div>
            ))}
        </div>
        <button className="services-btn">FIND OUT MORE →</button>
        </section>
    );
    };

    export default Services;




