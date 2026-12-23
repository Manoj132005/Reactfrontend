
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import {
  products,
  getWishlist,
  saveWishlist,
  formatPrice,
  addToCart
} from "./StoreData";

import "./Wishlist.css";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(getWishlist());
  const [notification, setNotification] = useState("");

  const savedProducts = products.filter((product) =>
    wishlist.includes(product.id)
  );

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);

  const removeItem = (id) => {
    const updated = wishlist.filter((item) => item !== id);

    setWishlist(updated);
    saveWishlist(updated);
    setNotification("Product removed from wishlist.");
  };

  const handleAddToCart = (product) => {
    addToCart(product.id);
    setNotification(`${product.name} added to cart!`);
  };

  return (
    <>
      <Navbar />

      <main className="wl-page">

        {/* PAGE HEADING */}

        <section className="wl-heading">
          <span className="wl-eyebrow">
            YOUR PERSONAL COLLECTION
          </span>

          <h1>
            My <span>Wishlist.</span>
          </h1>

          <p>
            Keep your favourite gadgets together and shop
            whenever you are ready.
          </p>
        </section>

        {savedProducts.length === 0 ? (

          /* EMPTY WISHLIST */

          <section className="wl-empty">

            <div className="wl-empty-icon">
              <svg
                width="65"
                height="65"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>

            <h2>Your wishlist is empty</h2>

            <p>
              Discover amazing electronics and save the
              products you love.
            </p>

            <Link to="/products" className="wl-shop-btn">
              Explore Products →
            </Link>

          </section>

        ) : (

          <>

            {/* WISHLIST HEADER */}

            <div className="wl-results">
              <div>
                <h2>Saved Products</h2>

                <p>
                  {savedProducts.length} saved{" "}
                  {savedProducts.length === 1 ? "item" : "items"}
                </p>
              </div>

              <Link to="/products">
                Continue Shopping →
              </Link>
            </div>

            {/* PRODUCT GRID */}

            <section className="wl-grid">

              {savedProducts.map((product) => {

                const discount = product.oldPrice > product.price
                  ? Math.round(
                      ((product.oldPrice - product.price) /
                        product.oldPrice) * 100
                    )
                  : 0;

                return (
                  <article
                    className="wl-card"
                    key={product.id}
                  >

                    {/* DISCOUNT */}

                    {discount > 0 && (
                      <span className="wl-discount">
                        {discount}% OFF
                      </span>
                    )}

                    {/* REMOVE WISHLIST ITEM */}

                    <button
                      className="wl-remove"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      title="Remove from wishlist"
                    >
                      ♥
                    </button>

                    {/* LOCAL PRODUCT IMAGE */}

                    <Link
                      to={`/product/${product.id}`}
                      className="wl-product-image"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                      />
                    </Link>

                    {/* PRODUCT DETAILS */}

                    <div className="wl-card-info">

                      <small className="wl-category">
                        {product.category}
                      </small>

                      <h3>{product.name}</h3>

                      <p className="wl-rating">
                        ★ {product.rating} / 5
                      </p>

                      <div className="wl-price">
                        <strong>
                          {formatPrice(product.price)}
                        </strong>

                        <del>
                          {formatPrice(product.oldPrice)}
                        </del>
                      </div>

                      <div className="wl-actions">

                        <Link
                          to={`/product/${product.id}`}
                          className="wl-details-btn"
                        >
                          View Details
                        </Link>

                        <button
                          className="wl-cart-btn"
                          onClick={() => handleAddToCart(product)}
                        >
                          + Add to Cart
                        </button>

                      </div>

                      <button
                        className="wl-remove-text"
                        onClick={() => removeItem(product.id)}
                      >
                        Remove from Wishlist
                      </button>

                    </div>
                  </article>
                );
              })}

            </section>
          </>
        )}

        {/* NOTIFICATION */}

        {notification && (
          <div className="wl-notification" role="status">
            ✓ {notification}
          </div>
        )}

      </main>
    </>
  );
}
