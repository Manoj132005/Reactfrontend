
import React from "react";
import Navbar from "./Navbar";
import "./InfoPages.css";

function About() {
  return (
    <div className="info-page">
      <Navbar />

      <section className="info-hero">
        <span className="info-tag">ABOUT ELECTROSTORE</span>
        <h1>Technology That <span>Moves You Forward.</span></h1>
        <p>
          Welcome to ElectroStore, your destination for discovering
          innovative electronics, smart gadgets and everyday technology.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <span className="info-tag">WHO WE ARE</span>
          <h2>Making Technology <span>Accessible to Everyone.</span></h2>
          <p>
            ElectroStore is an online electronics shopping platform
            designed to make discovering and purchasing gadgets simple,
            convenient and enjoyable.
          </p>
          <p>
            From laptops and smartphones to headphones and smart
            accessories, we bring a variety of technology products
            together in one place.
          </p>
        </div>

        <div className="about-highlight">
          <div className="highlight-icon">⚡</div>
          <h3>Our Mission</h3>
          <p>
            To make modern technology accessible through a simple,
            user-friendly and enjoyable shopping experience.
          </p>
        </div>
      </section>

      <section className="about-values">
        <h2>Why Choose <span>ElectroStore?</span></h2>
        <div className="value-grid">
          <div className="value-card">
            <span>💻</span>
            <h3>Quality Products</h3>
            <p>Explore a curated selection of electronics and gadgets.</p>
          </div>

          <div className="value-card">
            <span>🚀</span>
            <h3>Easy Shopping</h3>
            <p>Discover products through a smooth shopping experience.</p>
          </div>

          <div className="value-card">
            <span>🤝</span>
            <h3>Customer First</h3>
            <p>We aim to make every shopping experience convenient.</p>
          </div>
        </div>
      </section>

      <footer className="info-footer">
        <h2>Electro<span>Store.</span></h2>
        <p>Your world of technology, all in one place.</p>
        <p>© 2026 ElectroStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default About;
