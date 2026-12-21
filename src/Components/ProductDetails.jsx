
import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "./Navbar";

import {
  products,
  formatPrice,
  addToCart,
  toggleWishlist,
  getWishlist
} from "./StoreData";

import "./ProductPages.css";

export default function ProductDetails() {

  const { id } = useParams();

  const product = products.find(
    item => item.id === Number(id)
  );

  const [wishlist, setWishlist] = useState(getWishlist());

  // Product not found
  if (!product) {
    return (
      <>
        <Navbar />

        <main className="store-empty">
          <h2>Product not found</h2>

          <Link to="/products">
            Back to Products
          </Link>
        </main>
      </>
    );
  }

  const inWishlist = wishlist.includes(product.id);

  // Add to cart
  const handleAddToCart = () => {
    addToCart(product.id);
    alert("Product added to cart!");
  };

  // Wishlist
  const handleWishlist = () => {
    const updatedWishlist = toggleWishlist(product.id);

    setWishlist(updatedWishlist);

    alert(
      updatedWishlist.includes(product.id)
        ? "Added to wishlist!"
        : "Removed from wishlist!"
    );
  };

  return (
    <>
      <Navbar />

      <main className="detail-page">

        {/* Breadcrumb */}
        <div className="detail-breadcrumb">

          <Link to="/">Home</Link>

          {" / "}

          <Link to="/products">Products</Link>

          {" / "}

          {product.name}

        </div>

        {/* Product Details */}
        <section className="detail-layout">

          {/* Product Image */}
          <div className="detail-visual">

            <img
              src={product.image}
              alt={product.name}
              onError={e => {
                e.currentTarget.style.display = "none";
              }}
            />

            <small>{product.badge}</small>

          </div>

          {/* Product Information */}
          <div className="detail-info">

            <span className="store-eyebrow">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            {/* Rating */}
            <p className="store-rating">
              ★ {product.rating} / 5 Customer Rating
            </p>

            {/* Price */}
            <div className="detail-price">

              <strong>
                {formatPrice(product.price)}
              </strong>

              <del>
                {formatPrice(product.oldPrice)}
              </del>

            </div>

            {/* Description */}
            <p className="detail-description">
              {product.description}
            </p>

            {/* Benefits */}
            <ul className="detail-benefits">

              <li>
                ✓ Quality-focused product selection
              </li>

              <li>
                ✓ Customer support assistance
              </li>

              <li>
                ✓ Secure checkout interface
              </li>

              <li>
                ✓ Convenient shopping experience
              </li>

            </ul>

            {/* Action Buttons */}
            <div className="detail-actions">

              <button onClick={handleAddToCart}>
                Add to Cart
              </button>

              <button
                className="detail-wishlist"
                onClick={handleWishlist}
              >
                {inWishlist
                  ? "♥ Wishlisted"
                  : "♡ Add to Wishlist"}
              </button>

            </div>

            {/* Cart Link */}
            <Link
              to="/cart"
              className="detail-cart-link"
            >
              View Shopping Cart →
            </Link>

          </div>

        </section>

        {/* More Products */}
        <section className="detail-more-products">

          <h2>You May Also Like</h2>

          <div className="store-grid">

            {products
              .filter(item => item.id !== product.id)
              .slice(0, 4)
              .map(item => (

                <article
                  className="store-card"
                  key={item.id}
                >

                  <Link
                    to={`/product/${item.id}`}
                    className="store-product-visual"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />
                  </Link>

                  <div className="store-card-info">

                    <small>{item.category}</small>

                    <h3>{item.name}</h3>

                    <div className="store-price">
                      <strong>
                        {formatPrice(item.price)}
                      </strong>
                    </div>

                    <div className="store-card-actions">
                      <Link to={`/product/${item.id}`}>
                        View Details
                      </Link>
                    </div>

                  </div>

                </article>

              ))}

          </div>

        </section>

      </main>
    </>
  );
}
