import React from "react";
import Navbar from "./Navbar";
import "./Pages.css";

export default function About() {
  return (
    <>
      <Navbar />
      <section className="page-banner">
        <h1>About <span>ElectroStore</span></h1>
        <p>Technology that makes everyday life smarter.</p>
      </section>

      <section className="about-container">
        <div className="about-image">⚡</div>
        <div className="about-content">
          <h2>Who We Are</h2>
          <p>
            ElectroStore is an online electronics shopping platform
            designed to bring the latest gadgets and technology
            products together in one place.
          </p>
          <p>
            Our goal is to provide customers with a simple shopping
            experience, quality products and excellent customer support.
          </p>
          <h3>Our Mission</h3>
          <p>To make modern technology accessible and convenient for everyone.</p>
          <h3>Our Vision</h3>
          <p>To become a trusted destination for electronics and gadget lovers.</p>
        </div>
      </section>
    </>
  );
}