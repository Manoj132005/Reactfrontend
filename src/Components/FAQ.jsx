import React from "react";
import Navbar from "./Navbar";
import "./Pages.css";

const questions = [
  {
    question: "How can I place an order?",
    answer: "Visit our Products page, select your favourite product and add it to your cart."
  },
  {
    question: "What payment methods are accepted?",
    answer: "Payment methods will be available during checkout once payment integration is added."
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery time depends on the delivery location and product availability."
  },
  {
    question: "Can I return a product?",
    answer: "Products can be returned according to the applicable return policy."
  },
  {
    question: "How can I contact customer support?",
    answer: "You can contact us through our Contact Us page or email support@electrostore.com."
  },
  {
    question: "Do I need an account to shop?",
    answer: "You can browse products without an account. Account features can be enabled through backend integration."
  }
];

export default function FAQ() {
  return (
    <>
      <Navbar />

      <section className="page-banner">
        <h1>Frequently Asked <span>Questions</span></h1>
        <p>Find answers to your questions.</p>
      </section>

      <section className="faq-container">
        {questions.map((item, index) => (
          <details className="faq-item" key={index}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}