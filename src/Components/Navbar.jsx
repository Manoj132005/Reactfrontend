
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

import logo from "../Assets/Images/ElectroStore-Logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(
        `/products?search=${encodeURIComponent(search.trim())}`
      );

      setSearch("");
      closeMenu();
    }
  };

  return (
    <header className="es-navbar">

      <div className="es-nav-container">

        {/* ELECTROSTORE LOGO */}

        <Link
          to="/"
          className="es-logo"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="ElectroStore"
            className="es-logo-image"
          />
        </Link>

        {/* SEARCH BAR */}

        <form
          className="es-search"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search electronics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search electronics"
          />

          <button
            type="submit"
            aria-label="Search"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </form>

        {/* MOBILE MENU */}

        <button
          className="es-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>

        {/* NAVIGATION LINKS */}

        <nav
          className={`es-nav-links ${
            menuOpen ? "es-active" : ""
          }`}
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <NavLink to="/faq" onClick={closeMenu}>
            FAQ
          </NavLink>
        </nav>

        {/* NAVIGATION ACTIONS */}

        <div
          className={`es-nav-actions ${
            menuOpen ? "es-actions-active" : ""
          }`}
        >

          {/* WISHLIST */}

          <Link
            to="/wishlist"
            className="es-icon-link"
            onClick={closeMenu}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>

            <small>Wishlist</small>
          </Link>

          {/* SHOPPING CART */}

          <Link
            to="/cart"
            className="es-icon-link"
            onClick={closeMenu}
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>

            <small>Cart</small>
          </Link>

          {/* LOGIN */}

          <Link
            to="/login"
            className="es-login-btn"
            onClick={closeMenu}
          >
            Login

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

        </div>
      </div>

      {/* ANNOUNCEMENT BAR */}

      <div className="es-nav-promo">
        <span>✦</span>

        Discover the latest tech. Upgrade your everyday.

        <span>✦</span>
      </div>

    </header>
  );
}

export default Navbar;
