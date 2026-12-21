
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import {
  products,
  getWishlist,
  saveWishlist,
  formatPrice,
  addToCart
} from "./StoreData";
import "./ProductPages.css";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(getWishlist());

  const savedProducts = products.filter(product =>
    wishlist.includes(product.id)
  );

  const removeItem = (id) => {
    const updated = wishlist.filter(item => item !== id);
    setWishlist(updated);
    saveWishlist(updated);
  };

  return (
    <>
      <Navbar />
      <main className="store-page">
        <section className="store-heading">
          <span className="store-eyebrow">YOUR COLLECTION</span>
          <h1>My <span>Wishlist.</span></h1>
          <p>Your favourite gadgets, all in one place.</p>
        </section>

        {savedProducts.length === 0 ? (
          <div className="store-empty">
            <span>♡</span>
            <h2>Your wishlist is empty</h2>
            <p>Save products you love and find them here later.</p>
            <Link className="empty-link" to="/products">Explore Products →</Link>
          </div>
        ) : (
          <section className="store-grid">
            {savedProducts.map(product => (
              <article className="store-card" key={product.id}>
                <button
                  className="store-heart"
                  onClick={() => removeItem(product.id)}
                  aria-label="Remove from wishlist"
                >♥</button>

                <Link to={`/product/${product.id}`} className="store-product-visual">
                  <span>{product.icon}</span>
                </Link>

                <div className="store-card-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <div className="store-price">
                    <strong>{formatPrice(product.price)}</strong>
                  </div>
                  <div className="store-card-actions">
                    <Link to={`/product/${product.id}`}>Details</Link>
                    <button onClick={() => {
                      addToCart(product.id);
                      alert("Added to cart!");
                    }}>+ Cart</button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}
