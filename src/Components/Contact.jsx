
import React, { useState } from "react";
import Navbar from "./Navbar";
import "./InfoPages.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="info-page">
      <Navbar />

      <section className="info-hero contact-hero">
        <span className="info-tag">GET IN TOUCH</span>
        <h1>Let's Start a <span>Conversation.</span></h1>
        <p>
          Have a question or need assistance? Send us a message.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-details">
          <span className="info-tag">CONTACT US</span>
          <h2>We'd Love to <span>Hear From You.</span></h2>

          <p>
            Whether you have a question about our products or need
            assistance navigating the website, feel free to reach out.
          </p>

          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>support@electrostore.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Bangalore, Karnataka, India</p>
            </div>
          </div>

          <p className="contact-note">
            Note: The contact details above are demonstration details.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a <span>Message</span></h2>

          {submitted && (
            <div className="success-message">
              Thank you! Your message has been submitted in this demo.
            </div>
          )}

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label>Your Message</label>
          <textarea
            name="message"
            placeholder="Write your message here..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message →</button>
        </form>
      </section>

      <footer className="info-footer">
        <h2>Electro<span>Store.</span></h2>
        <p>Your world of technology, all in one place.</p>
        <p>© 2026 ElectroStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Contact;
