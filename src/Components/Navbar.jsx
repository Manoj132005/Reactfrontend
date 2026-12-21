
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      closeMenu();
    }
  };

  return (
    <header className="es-navbar">
      <div className="es-nav-container">

        {/* Brand logo */}
        <Link to="/" className="es-logo" onClick={closeMenu}>
          <span className="es-logo-icon">E</span>
          <span>Electro<span className="es-logo-yellow">Store</span></span>
          <span className="es-logo-dot">.</span>
        </Link>

        {/* Search bar */}
        <form className="es-search" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search laptops, mobiles, gadgets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">⌕</button>
        </form>

        {/* Mobile menu button */}
        <button
          className="es-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation */}
        <nav className={`es-nav-links ${menuOpen ? "es-active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
          <Link to="/faq" onClick={closeMenu}>FAQ</Link>
        </nav>

        {/* Right-side actions */}
        <div className={`es-nav-actions ${menuOpen ? "es-actions-active" : ""}`}>
          <Link to="/wishlist" className="es-icon-link" onClick={closeMenu}>
            <span>♡</span>
            <small>Wishlist</small>
          </Link>

          <Link to="/cart" className="es-icon-link" onClick={closeMenu}>
            <span>🛒</span>
            <small>Cart</small>
          </Link>

          <Link to="/login" className="es-login-btn" onClick={closeMenu}>
            Login <span>→</span>
          </Link>
        </div>

      </div>

      {/* Bottom announcement strip */}
      <div className="es-nav-promo">
        <span>✦</span> Discover the latest tech. Upgrade your everyday.
        <span>✦</span>
      </div>
    </header>
  );
}

export default Navbar;
