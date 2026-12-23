
import React from "react";
import Navbar from "./Navbar";
import "./Home.css";
import hero from "../Assets/Images/Hero.jpg";

import laptop from "../Assets/Images/Laptop.jpg";
import mobile from "../Assets/Images/Phone.jpg";
import headphones from "../Assets/Images/Headphones.jpg";
import smartwatch from "../Assets/Images/Smartwatches.jpg";
import keyboard from "../Assets/Images/Keyboards.jpg";


const categories = [
  { icon: "💻", name: "Laptops", description: "Power your productivity" },
  { icon: "📱", name: "Smartphones", description: "Stay connected" },
  { icon: "🎧", name: "Audio", description: "Experience better sound" },
  { icon: "⌚", name: "Smart Watches", description: "Technology on your wrist" },
  { icon: "⌨️", name: "Accessories", description: "Upgrade your setup" },
  { icon: "🎮", name: "Gaming", description: "Level up your gaming" }
];

const products = [
  {
    name: "Premium Laptop",
    category: "Computing",
    price: "₹65,999",
    oldPrice: "₹75,999",
    image: laptop,
    badge: "BEST SELLER"
  },
  {
    name: "Smartphone Pro",
    category: "Mobiles",
    price: "₹29,999",
    oldPrice: "₹34,999",
    image: mobile,
    badge: "POPULAR"
  },
  {
    name: "Wireless Headphones",
    category: "Audio",
    price: "₹3,499",
    oldPrice: "₹4,999",
    image: headphones,
    badge: "20% OFF"
  },
  {
    name: "Smart Watch",
    category: "Wearables",
    price: "₹4,999",
    oldPrice: "₹6,499",
    image: smartwatch,
    badge: "NEW"
  },
  {
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: "₹2,499",
    oldPrice: "₹3,499",
    image: keyboard,
    badge: "TRENDING"
  }
];

function Home() {
  return (
    <>
      <Navbar />

      <main className="electro-home">

        {/* Hero */}
        <section className="premium-hero">
          <div className="hero-background-circle"></div>

          <div className="premium-hero-content">
            <span className="eyebrow">
              THE FUTURE OF TECHNOLOGY
            </span>

            <h1>
              Technology That
              <br />
              <span>Moves You Forward.</span>
            </h1>

            <p>
              Discover premium electronics, innovative gadgets
              and smart accessories designed for your lifestyle.
            </p>

            <div className="hero-actions">
              <a href="/products" className="yellow-button">
                Explore Products ↗
              </a>

              <a href="/about" className="outline-button">
                Discover ElectroStore
              </a>
            </div>

            <div className="hero-highlights">
              <div>
                <strong>500+</strong>
                <span>Products</span>
              </div>
              <div>
                <strong>10K+</strong>
                <span>Customers</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Support</span>
              </div>
            </div>
          </div>

          <div className="premium-hero-image">
            <div className="hero-image-glow"></div>
            <img src={hero} alt="ElectroStore Premium Electronics" />

            <div className="hero-floating-card">
              <span>✦ FEATURED COLLECTION</span>
              <strong>Next-Gen Technology</strong>
              <small>Explore the latest gadgets</small>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="premium-benefits">
          <div>
            <span>🚚</span>
            <section>
              <h3>Fast Delivery</h3>
              <p>Convenient shopping</p>
            </section>
          </div>

          <div>
            <span>🔒</span>
            <section>
              <h3>Secure Shopping</h3>
              <p>Safe experience</p>
            </section>
          </div>

          <div>
            <span>💎</span>
            <section>
              <h3>Quality Gadgets</h3>
              <p>Selected electronics</p>
            </section>
          </div>

          <div>
            <span>🎧</span>
            <section>
              <h3>Customer Support</h3>
              <p>We're here to help</p>
            </section>
          </div>
        </section>

        {/* Categories */}
        <section className="premium-section">
          <div className="premium-heading">
            <div>
              <span className="eyebrow">EXPLORE OUR COLLECTION</span>
              <h2>Shop By Category<span>.</span></h2>
              <p>Find the technology that fits your world.</p>
            </div>

            <a href="/products" className="text-link">
              View All Categories ↗
            </a>
          </div>

          <div className="premium-category-grid">
            {categories.map((category) => (
              <a
                href="/products"
                className="premium-category-card"
                key={category.name}
              >
                <span className="category-symbol">{category.icon}</span>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* Products */}
        <section className="premium-section featured-section">
          <div className="premium-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Featured Products<span>.</span></h2>
              <p>Discover gadgets worth getting excited about.</p>
            </div>

            <a href="/products" className="text-link">
              Explore All Products ↗
            </a>
          </div>

          <div className="premium-product-grid">
            {products.map((product) => (
              <article className="premium-product-card" key={product.name}>
                <div className="premium-product-image">
                  <span className="premium-product-badge">
                    {product.badge}
                  </span>

                  <img src={product.image} alt={product.name} />
                </div>

                <div className="premium-product-info">
                  <span className="premium-product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <div className="premium-rating">
                    ★★★★★ <span>Customer favourite</span>
                  </div>

                  <div className="premium-price">
                    <strong>{product.price}</strong>
                    <del>{product.oldPrice}</del>
                  </div>

                  <a href="/contact" className="product-enquire-button">
                    Enquire Now ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Promotional banner */}
        <section className="premium-offer">
          <div>
            <span className="eyebrow">YOUR NEXT UPGRADE STARTS HERE</span>
            <h2>
              Make Every Moment
              <br />
              More <span>Powerful.</span>
            </h2>
            <p>
              Explore innovative gadgets and discover technology
              that makes everyday life smarter.
            </p>

            <a href="/products" className="dark-button">
              Shop Collection ↗
            </a>
          </div>

          <div className="offer-graphic">⚡</div>
        </section>

        {/* Why choose us */}
        <section className="premium-section">
          <div className="premium-heading centered">
            <div>
              <span className="eyebrow">THE ELECTROSTORE DIFFERENCE</span>
              <h2>Why Choose Us<span>.</span></h2>
              <p>Technology shopping made simple and convenient.</p>
            </div>
          </div>

          <div className="premium-why-grid">
            <div>
              <span>✦</span>
              <h3>Curated Selection</h3>
              <p>Explore a collection of popular electronic gadgets.</p>
            </div>

            <div>
              <span>₹</span>
              <h3>Great Value</h3>
              <p>Discover attractive prices and exciting offers.</p>
            </div>

            <div>
              <span>⚡</span>
              <h3>Easy Experience</h3>
              <p>Find your favourite products with ease.</p>
            </div>

            <div>
              <span>♡</span>
              <h3>Customer First</h3>
              <p>We focus on making your shopping experience better.</p>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="premium-newsletter">
          <div>
            <span className="eyebrow">STAY IN THE LOOP</span>
            <h2>Technology updates. Exclusive offers.</h2>
            <p>Stay connected with the latest from ElectroStore.</p>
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
            <button type="submit">Subscribe ↗</button>
          </form>
        </section>

        {/* Footer */}
        <footer className="premium-footer">
          <div className="premium-footer-grid">
            <div>
              <h2>Electro<span>Store</span>.</h2>
              <p>
                Discover technology, explore possibilities
                and upgrade your everyday life.
              </p>
            </div>

            <div>
              <h3>Explore</h3>
              <a href="/">Home</a>
              <a href="/about">About Us</a>
              <a href="/products">Products</a>
            </div>

            <div>
              <h3>Customer Care</h3>
              <a href="/contact">Contact Us</a>
              <a href="/faq">FAQ</a>
              <a href="/cart">Shopping Cart</a>
              <a href="/login">My Account</a>
            </div>

            <div>
              <h3>Get In Touch</h3>
              <p>support@electrostore.com</p>
              <p>+91 98765 43210</p>
              <p>Bangalore, India</p>
            </div>
          </div>

          <div className="premium-footer-bottom">
            <p>© 2026 ElectroStore. All rights reserved.</p>
            <p>Designed for technology lovers.</p>
          </div>
        </footer>

      </main>
    </>
  );
}

export default Home;
