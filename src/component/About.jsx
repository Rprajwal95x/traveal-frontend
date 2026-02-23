import React from "react";


export default function About() {
  return (
    <div className="about-container">
      {/* HERO */}
      <section className="about-hero fade-in">
        <h1>About TravelWorld</h1>
        <p>Making your travel dreams come true 🌍</p>
      </section>

      {/* ABOUT */}
      <section className="about-section slide-left">
        <h2>Who We Are</h2>
        <p>
          TravelWorld is a trusted travel partner offering affordable,
          customized, and memorable travel experiences across the globe.
        </p>
      </section>

      {/* MISSION */}
      <section className="about-section slide-right">
        <h2>Our Mission</h2>
        <p>
          To deliver safe, enjoyable, and unforgettable journeys for every
          traveler.
        </p>
      </section>

      {/* WHY US */}
      <section className="about-section fade-up">
        <h2>Why Choose Us</h2>
        <ul>
          <li>✔ 10+ Years Experience</li>
          <li>✔ 24/7 Customer Support</li>
          <li>✔ Customized Packages</li>
          <li>✔ Trusted by 50K+ Travelers</li>
        </ul>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card zoom-in">
          <h3>50K+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat-card zoom-in">
          <h3>100+</h3>
          <p>Destinations</p>
        </div>
        <div className="stat-card zoom-in">
          <h3>10+</h3>
          <p>Years</p>
        </div>
      </section>
    </div>
  );
}
