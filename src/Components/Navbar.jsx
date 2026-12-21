
import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="/" className="nav-logo" onClick={closeMenu}>
          Electro<span>Store</span>
          <span className="logo-dot">.</span>
        </a>

        {/* Hamburger button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><a href="/" onClick={closeMenu}>Home</a></li>
          <li><a href="/about" onClick={closeMenu}>About Us</a></li>
          <li><a href="/products" onClick={closeMenu}>Products</a></li>
          <li><a href="/contact" onClick={closeMenu}>Contact</a></li>
          <li><a href="/faq" onClick={closeMenu}>FAQ</a></li>
        </ul>

        {/* Right-side buttons */}
        <div className="nav-actions">
          <a href="/login" className="login-btn">Login</a>
          <a href="/cart" className="cart-btn">
            🛒 Cart
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
