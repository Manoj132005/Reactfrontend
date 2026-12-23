
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

import {
  products,
  getCart,
  saveCart,
  formatPrice
} from "./StoreData";

import "./Cart.css";

export default function Cart() {
  const [cart, setCart] = useState(getCart());

  const cartProducts = cart
    .map((item) => ({
      ...products.find((product) => product.id === item.id),
      quantity: item.quantity
    }))
    .filter((item) => item.id);

  const itemCount = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const originalTotal = cartProducts.reduce(
    (total, item) =>
      total + (item.oldPrice || item.price) * item.quantity,
    0
  );

  const savings = originalTotal - subtotal;

  const shipping =
    subtotal === 0 || subtotal >= 2000 ? 0 : 99;

  const total = subtotal + shipping;

  const shippingProgress = Math.min(
    (subtotal / 2000) * 100,
    100
  );

  const updateQuantity = (id, amount) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + amount
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updated);
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);

    setCart(updated);
    saveCart(updated);
  };

  const clearCart = () => {
    if (window.confirm("Remove all products from your cart?")) {
      setCart([]);
      saveCart([]);
    }
  };

  return (
    <>
      <Navbar />

      <main className="ec-cart-page">

        {/* PAGE HEADING */}

        <section className="ec-cart-heading">
          <span className="ec-cart-eyebrow">
            YOUR SHOPPING BAG
          </span>

          <h1>
            Shopping <span>Cart.</span>
          </h1>

          <p>
            Review your favourite gadgets and get ready
            for your next upgrade.
          </p>
        </section>

        {cartProducts.length === 0 ? (

          /* EMPTY CART */

          <section className="ec-cart-empty">

            <div className="ec-empty-icon">
              <svg
                width="65"
                height="65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
              </svg>
            </div>

            <h2>Your Cart Is Empty</h2>

            <p>
              Your next favourite gadget is waiting for you.
              Start exploring our collection.
            </p>

            <Link
              to="/products"
              className="ec-empty-shop"
            >
              Start Shopping →
            </Link>

          </section>

        ) : (

          <section className="ec-cart-layout">

            {/* LEFT SIDE: CART PRODUCTS */}

            <div className="ec-cart-main">

              {/* CART HEADER */}

              <div className="ec-cart-top">
                <div>
                  <h2>Your Items</h2>

                  <p>
                    {itemCount}{" "}
                    {itemCount === 1 ? "item" : "items"} in your cart
                  </p>
                </div>

                <button
                  className="ec-clear-cart"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>

              {/* FREE SHIPPING PROGRESS */}

              <div className="ec-shipping-banner">

                <div className="ec-shipping-message">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="1" y="3" width="15" height="13" />
                    <path d="M16 8h4l3 3v5h-7" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>

                  <span>
                    {subtotal >= 2000
                      ? "Great! Your order qualifies for FREE shipping."
                      : `Add ${formatPrice(2000 - subtotal)} more for FREE shipping.`}
                  </span>
                </div>

                <div className="ec-progress-track">
                  <div
                    className="ec-progress-fill"
                    style={{
                      width: `${shippingProgress}%`
                    }}
                  />
                </div>

              </div>

              {/* CART PRODUCT LIST */}

              <div className="ec-cart-items">

                {cartProducts.map((item) => (

                  <article
                    className="ec-cart-item"
                    key={item.id}
                  >

                    {/* LOCAL PRODUCT IMAGE */}

                    <Link
                      to={`/product/${item.id}`}
                      className="ec-cart-image"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />
                    </Link>

                    {/* PRODUCT INFORMATION */}

                    <div className="ec-item-info">

                      <small>{item.category}</small>

                      <Link to={`/product/${item.id}`}>
                        <h3>{item.name}</h3>
                      </Link>

                      <p className="ec-item-rating">
                        ★ {item.rating} / 5
                      </p>

                      <div className="ec-item-price">
                        <strong>
                          {formatPrice(item.price)}
                        </strong>

                        <del>
                          {formatPrice(item.oldPrice)}
                        </del>
                      </div>

                      {/* QUANTITY CONTROLS */}

                      <div className="ec-quantity">

                        <button
                          onClick={() =>
                            updateQuantity(item.id, -1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>

                      </div>
                    </div>

                    {/* ITEM TOTAL */}

                    <div className="ec-item-right">

                      <small>Item Total</small>

                      <strong>
                        {formatPrice(
                          item.price * item.quantity
                        )}
                      </strong>

                      <button
                        className="ec-remove-btn"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14M10 10v6M14 10v6" />
                        </svg>

                        Remove
                      </button>

                    </div>

                  </article>
                ))}

              </div>

              <Link
                to="/products"
                className="ec-continue-shopping"
              >
                ← Continue Shopping
              </Link>

            </div>

            {/* RIGHT SIDE: ORDER SUMMARY */}

            <aside className="ec-summary">

              <h2>Order Summary</h2>

              <div className="ec-summary-divider" />

              <div className="ec-summary-row">
                <span>Original Price</span>

                <strong>
                  {formatPrice(originalTotal)}
                </strong>
              </div>

              <div className="ec-summary-row">
                <span>Product Discount</span>

                <strong className="ec-saving">
                  −{formatPrice(savings)}
                </strong>
              </div>

              <div className="ec-summary-row">
                <span>Subtotal</span>

                <strong>
                  {formatPrice(subtotal)}
                </strong>
              </div>

              <div className="ec-summary-row">
                <span>Shipping</span>

                <strong
                  className={shipping === 0 ? "ec-saving" : ""}
                >
                  {shipping === 0
                    ? "FREE"
                    : formatPrice(shipping)}
                </strong>
              </div>

              <div className="ec-summary-divider" />

              <div className="ec-summary-total">
                <span>Total Amount</span>

                <strong>
                  {formatPrice(total)}
                </strong>
              </div>

              {savings > 0 && (
                <div className="ec-savings-banner">
                  You save {formatPrice(savings)} on this order!
                </div>
              )}

              <Link
                to="/checkout"
                className="ec-checkout-btn"
              >
                Proceed to Checkout →
              </Link>

              <div className="ec-checkout-note">

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect
                    x="5"
                    y="10"
                    width="14"
                    height="11"
                    rx="2"
                  />

                  <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                </svg>

                <div>
                  <strong>Demo Checkout</strong>

                  <p>No real payment will be collected.</p>
                </div>

              </div>

            </aside>

          </section>
        )}

      </main>
    </>
  );
}
