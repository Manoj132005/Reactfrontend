import React from "react";
import Navbar from "./Navbar";
import "./Pages.css";

export default function Cart() {
  return (
    <>
      <Navbar />

      <section className="page-banner">
        <h1>Shopping <span>Cart</span></h1>
        <p>Your selected products will appear here.</p>
      </section>

      <section className="cart-container">

        <div className="empty-cart">
          <div>🛒</div>
          <h2>Your Cart Is Empty!</h2>
          <p>You haven't added any products yet.</p>
          <a href="/products">Continue Shopping →</a>
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <p>Subtotal: <strong>₹0</strong></p>
          <p>Shipping: <strong>₹0</strong></p>
          <hr />
          <h3>Total: ₹0</h3>
          <button disabled>Proceed To Checkout</button>
        </div>

      </section>
    </>
  );
}