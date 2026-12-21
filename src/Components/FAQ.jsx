
import React, { useState } from "react";
import Navbar from "./Navbar";
import "./InfoPages.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const questions = [
    {
      question: "What is ElectroStore?",
      answer:
        "ElectroStore is an online electronics shopping platform where you can explore laptops, smartphones, headphones and other gadgets."
    },
    {
      question: "How can I search for a product?",
      answer:
        "Visit our Products page and use the search bar or category filters to find the products you are looking for."
    },
    {
      question: "How do I add products to my cart?",
      answer:
        "Open the Products page, select your preferred product and click the Add to Cart button."
    },
    {
      question: "Can I save products for later?",
      answer:
        "Yes. Click the heart icon on a product to add it to your Wishlist. You can view saved products from the Wishlist page."
    },
    {
      question: "How can I place an order?",
      answer:
        "Add products to your cart, proceed to Checkout and enter your delivery information. The current website uses a demonstration checkout and does not process real payments."
    },
    {
      question: "How can I contact ElectroStore?",
      answer:
        "You can visit our Contact page and submit the contact form with your name, email address and message."
    }
  ];

  return (
    <div className="info-page">
      <Navbar />

      <section className="info-hero faq-hero">
        <span className="info-tag">HELP CENTER</span>
        <h1>Frequently Asked <span>Questions.</span></h1>
        <p>
          Find answers to common questions about shopping with ElectroStore.
        </p>
      </section>

      <section className="faq-container">
        <h2>How Can We <span>Help You?</span></h2>

        <div className="faq-list">
          {questions.map((item, index) => (
            <div className="faq-item" key={index}>
              <button
                className="faq-question"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <span>{item.question}</span>
                <span className="faq-symbol">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="info-footer">
        <h2>Electro<span>Store.</span></h2>
        <p>Still have questions? Visit our Contact page.</p>
        <p>© 2026 ElectroStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default FAQ;
