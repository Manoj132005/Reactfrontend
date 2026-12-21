import React from "react";
import Navbar from "./Navbar";
import "./Pages.css";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <>
      <Navbar />

      <section className="page-banner">
        <h1>Contact <span>Us</span></h1>
        <p>We would love to hear from you.</p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>Have questions? Contact our support team.</p>

          <div>📧 support@electrostore.com</div>
          <div>📞 +91 98765 43210</div>
          <div>📍 Bangalore, India</div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us A Message</h2>

          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Subject</label>
          <input type="text" placeholder="Enter subject" required />

          <label>Message</label>
          <textarea rows="5" placeholder="Write your message..." required />

          <button type="submit">Send Message →</button>
        </form>

      </section>
    </>
  );
}