
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "./ProductPages.css";

export default function Checkout() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Demo order submitted! No actual payment or order has been placed.");
  };

  return (
    <>
      <Navbar />
      <main className="store-page">
        <section className="store-heading">
          <span className="store-eyebrow">ALMOST THERE</span>
          <h1>Secure <span>Checkout.</span></h1>
          <p>Enter your delivery information to continue.</p>
        </section>

        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "650px",
            margin: "auto",
            padding: "28px",
            background: "#171717",
            border: "1px solid #333",
            borderRadius: "12px"
          }}
        >
          {[
            ["Full Name", "text"],
            ["Email Address", "email"],
            ["Phone Number", "tel"],
            ["Delivery Address", "text"],
            ["City", "text"],
            ["PIN Code", "text"]
          ].map(([label, type]) => (
            <label
              key={label}
              style={{
                display: "block",
                color: "#ffd600",
                marginBottom: "17px",
                fontSize: "13px"
              }}
            >
              {label}
              <input
                type={type}
                placeholder={`Enter ${label.toLowerCase()}`}
                required
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  marginTop: "8px",
                  padding: "13px",
                  background: "#242424",
                  border: "1px solid #444",
                  borderRadius: "6px",
                  color: "white"
                }}
              />
            </label>
          ))}

          <p style={{ color: "#aaa", fontSize: "12px" }}>
            This is a demonstration checkout. It does not process payments.
          </p>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "15px",
              background: "#ffd600",
              color: "#111",
              border: "none",
              borderRadius: "7px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Place Demo Order →
          </button>

          <Link
            to="/cart"
            style={{
              display: "block",
              textAlign: "center",
              color: "#ffd600",
              marginTop: "18px"
            }}
          >
            Back to Cart
          </Link>
        </form>
      </main>
    </>
  );
}
