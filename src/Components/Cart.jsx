
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import {
  products,
  getCart,
  saveCart,
  formatPrice
} from "./StoreData";
import "./ProductPages.css";

export default function Cart() {
  const [cart, setCart] = useState(getCart());

  const cartProducts = cart.map(item => ({
    ...products.find(product => product.id === item.id),
    quantity: item.quantity
  })).filter(item => item.id);

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const shipping = subtotal === 0 || subtotal >= 2000 ? 0 : 99;
  const total = subtotal + shipping;

  const updateQuantity = (id, amount) => {
    const updated = cart
      .map(item => item.id === id
        ? { ...item, quantity: item.quantity + amount }
        : item
      )
      .filter(item => item.quantity > 0);

    setCart(updated);
    saveCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    saveCart(updated);
  };

  return (
    <>
      <Navbar />
      <main className="store-page">
        <section className="store-heading">
          <span className="store-eyebrow">YOUR SHOPPING BAG</span>
          <h1>Shopping <span>Cart.</span></h1>
          <p>Review your selected products before checkout.</p>
        </section>

        {cartProducts.length === 0 ? (
          <div className="store-empty">
            <span>🛒</span>
            <h2>Your Cart Is Empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/products" className="empty-link">Continue Shopping →</Link>
          </div>
        ) : (
          <section className="cart-layout">
            <div className="cart-items">
              {cartProducts.map(item => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-icon">{item.icon}</div>

                  <div className="cart-item-info">
                    <small>{item.category}</small>
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)}</strong>

                    <div className="cart-quantity">
                      <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>

                  <button
                    className="cart-remove"
                    onClick={() => removeItem(item.id)}
                  >Remove ✕</button>
                </article>
              ))}
            </div>

            <aside className="cart-summary-box">
              <h2>Order Summary</h2>
              <p>Subtotal <strong>{formatPrice(subtotal)}</strong></p>
              <p>Shipping <strong>{shipping === 0 ? "FREE" : formatPrice(shipping)}</strong></p>
              <hr />
              <h3>Total <span>{formatPrice(total)}</span></h3>
              <Link to="/checkout" className="checkout-button">
                Proceed to Checkout →
              </Link>
              <Link to="/products" className="continue-link">
                Continue Shopping
              </Link>
              <small>Demo checkout only. No payment is collected.</small>
            </aside>
          </section>
        )}
      </main>
    </>
  );
}
