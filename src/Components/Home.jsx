
import React from "react";
import Navbar from "./Navbar";
import "./Home.css";
import laptop from '../Assets/Images/laptop.jpg';
import mobile from '../Assets/Images/mobile.jpg';
import headphones from '../Assets/Images/headphones.jpg';
import smartwatch from '../Assets/Images/smartwatch.jpg';
import keyboard from '../Assets/Images/keyboard.jpg';

const categories = [
  { icon: "💻", name: "Laptops", count: "Explore laptops" },
  { icon: "📱", name: "Smartphones", count: "Latest smartphones" },
  { icon: "🎧", name: "Headphones", count: "Audio accessories" },
  { icon: "⌚", name: "Smart Watches", count: "Wearable technology" },
  { icon: "📷", name: "Cameras", count: "Capture every moment" },
  { icon: "🎮", name: "Gaming", count: "Gaming accessories" }
];

const products = [
  {
    name: "Premium Laptop",
    category: "Laptops",
    price: "₹65,999",
    oldPrice: "₹75,999",
    icon: "💻",
    badge: "Best Seller"
  },
  {
    name: "Smartphone Pro",
    category: "Smartphones",
    price: "₹29,999",
    oldPrice: "₹34,999",
    icon: "📱",
    badge: "Popular"
  },
  {
    name: "Wireless Headphones",
    category: "Audio",
    price: "₹3,499",
    oldPrice: "₹4,999",
    icon: "🎧",
    badge: "20% OFF"
  },
  {
    name: "Smart Watch",
    category: "Wearables",
    price: "₹4,999",
    oldPrice: "₹6,499",
    icon: "⌚",
    badge: "New"
  }
];

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO ELECTROSTORE</span>

          <h1>
            Upgrade Your World
            <br />
            With <span>Smart Technology.</span>
          </h1>

          <p>
            Discover the latest gadgets, electronics and smart
            accessories at unbeatable prices.
          </p>

          <div className="hero-buttons">
            <a href="/products" className="primary-btn">
              Shop Now →
            </a>
            <a href="/about" className="secondary-btn">
              Explore More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>500+</h3>
              <p>Products</p>
            </div>
            <div>
              <h3>10K+</h3>
              <p>Happy Customers</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>Quality Focus</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-circle">
            <div className="hero-gadget">🎧</div>
            <div className="floating-gadget gadget-one">📱</div>
            <div className="floating-gadget gadget-two">⌚</div>
            <div className="floating-gadget gadget-three">💻</div>
          </div>
          <div className="discount-tag">
            <strong>30% OFF</strong>
            <span>Special Offers</span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="benefit-item">
          <span>🚚</span>
          <div>
            <h4>Free Shipping</h4>
            <p>On selected orders</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>🔒</span>
          <div>
            <h4>Secure Payment</h4>
            <p>Safe transactions</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>↩️</span>
          <div>
            <h4>Easy Returns</h4>
            <p>Simple return process</p>
          </div>
        </div>

        <div className="benefit-item">
          <span>🎧</span>
          <div>
            <h4>24/7 Support</h4>
            <p>We're here to help</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="home-section categories-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE PRODUCTS</span>
            <h2>Shop By Category</h2>
            <p>Find the perfect gadgets for your everyday needs.</p>
          </div>
          <a href="/products" className="view-link">View All →</a>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <a href="/products" className="category-card" key={index}>
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.count}</p>
              <span className="category-arrow">→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section products-section">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Featured Products</h2>
            <p>Check out our popular gadgets and latest arrivals.</p>
          </div>
          <a href="/products" className="view-link">View All →</a>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <span className="product-badge">{product.badge}</span>

              <div className="product-image">
                {product.icon}
              </div>

              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>

                <div className="product-rating">
                  ⭐⭐⭐⭐⭐ <span>(4.8)</span>
                </div>

                <div className="product-price">
                  <strong>{product.price}</strong>
                  <del>{product.oldPrice}</del>
                </div>

                <a href="/cart" className="add-cart-btn">
                  Add to Cart +
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="offer-banner">
        <div className="offer-content">
          <span>LIMITED TIME OFFER</span>
          <h2>Big Deals. Bigger Savings.</h2>
          <p>
            Get exciting discounts on selected electronic gadgets.
            Don't miss out on your favourite technology.
          </p>
          <a href="/products" className="offer-btn">
            Explore Deals →
          </a>
        </div>

        <div className="offer-image">🎮</div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section why-section">
        <div className="section-heading centered-heading">
          <div>
            <span className="section-label">WHY ELECTROSTORE</span>
            <h2>Why Choose Us?</h2>
            <p>We make your online shopping experience better.</p>
          </div>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <span>💎</span>
            <h3>Quality Products</h3>
            <p>Discover carefully selected gadgets and electronics.</p>
          </div>

          <div className="why-card">
            <span>💰</span>
            <h3>Best Prices</h3>
            <p>Enjoy competitive prices and exciting offers.</p>
          </div>

          <div className="why-card">
            <span>⚡</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered conveniently.</p>
          </div>

          <div className="why-card">
            <span>🤝</span>
            <h3>Customer Support</h3>
            <p>Our support team is ready to assist you.</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="home-section reviews-section">
        <div className="section-heading centered-heading">
          <div>
            <span className="section-label">CUSTOMER FEEDBACK</span>
            <h2>What Our Customers Say</h2>
            <p>Experiences from our shopping community.</p>
          </div>
        </div>

        <div className="review-grid">
          <div className="review-card">
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p>"Great product quality and a smooth shopping experience!"</p>
            <h4>Rahul K.</h4>
            <span>Verified Customer</span>
          </div>

          <div className="review-card">
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p>"Good prices, attractive offers and quick delivery."</p>
            <h4>Priya S.</h4>
            <span>Verified Customer</span>
          </div>

          <div className="review-card">
            <div className="review-stars">⭐⭐⭐⭐⭐</div>
            <p>"Found all my favourite gadgets in one place."</p>
            <h4>Arjun M.</h4>
            <span>Verified Customer</span>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div>
          <span>STAY CONNECTED</span>
          <h2>Get Updates & Special Offers</h2>
          <p>Subscribe to receive updates about new products and deals.</p>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for subscribing!");
        }}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe →</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-grid">
          <div>
            <h2>Electro<span>Store</span>.</h2>
            <p>
              Your one-stop destination for the latest gadgets,
              electronics and smart technology.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/products">Products</a>
            <a href="/contact">Contact Us</a>
          </div>

          <div>
            <h3>Customer Service</h3>
            <a href="/faq">FAQ</a>
            <a href="/contact">Help & Support</a>
            <a href="/cart">Shopping Cart</a>
            <a href="/login">My Account</a>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>📧 support@electrostore.com</p>
            <p>📞 +91 98765 43210</p>
            <p>📍 Bangalore, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ElectroStore. All Rights Reserved.</p>
          <p>Designed with 💛 for gadget lovers.</p>
        </div>
      </footer>
    </>
  );
}
<div className="product-images">
  <img src={laptop} alt="Laptop" />
  <img src={mobile} alt="Mobile" />
  <img src={headphones} alt="Headphones" />
  <img src={smartwatch} alt="Smartwatch" />
</div>
export default Home;
