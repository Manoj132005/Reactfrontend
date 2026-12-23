
import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "./Navbar";

import {
  products,
  formatPrice,
  addToCart,
  getWishlist,
  toggleWishlist
} from "./StoreData";

import "./ProductPages.css";

export default function Products() {
  const [params] = useSearchParams();

  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [wishlist, setWishlist] = useState(getWishlist());
  const [notification, setNotification] = useState("");

  useEffect(() => {
    setSearch(params.get("search") || "");
  }, [params]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);

  const categories = [
    "All",
    "Laptops",
    "Mobiles",
    "Audio",
    "Wearables",
    "Cameras",
    "Gaming",
    "Accessories"
  ];

  const filtered = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort]);

  const handleWishlist = (id) => {
    const updatedWishlist = toggleWishlist(id);
    setWishlist(updatedWishlist);

    setNotification(
      updatedWishlist.includes(id)
        ? "Added to your wishlist!"
        : "Removed from your wishlist!"
    );
  };

  const handleAddToCart = (product) => {
    addToCart(product.id);
    setNotification(`${product.name} added to cart!`);
  };

  return (
    <>
      <Navbar />

      <main className="store-page">

        {/* PAGE HEADING */}

        <section className="store-heading">
          <span className="store-eyebrow">
            THE ELECTROSTORE COLLECTION
          </span>

          <h1>
            Find Your Next <span>Upgrade.</span>
          </h1>

          <p>
            Discover premium electronics, smart gadgets and
            technology designed for your everyday life.
          </p>
        </section>

        {/* SEARCH AND SORT */}

        <section className="store-toolbar">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search laptops, mobiles, headphones..."
            aria-label="Search products"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </section>

        {/* CATEGORY FILTERS */}

        <section className="store-categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </section>

        {/* RESULTS */}

        <div className="store-results">
          <h2>Our Products</h2>
          <span>{filtered.length} products found</span>
        </div>

        {/* PRODUCT CARDS */}

        <section className="store-grid">
          {filtered.map((product) => (
            <article className="store-card" key={product.id}>

              {product.badge && (
                <span className="store-badge">
                  {product.badge}
                </span>
              )}

              <button
                className="store-heart"
                onClick={() => handleWishlist(product.id)}
                aria-label={
                  wishlist.includes(product.id)
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                aria-pressed={wishlist.includes(product.id)}
                style={{
                  color: wishlist.includes(product.id)
                    ? "#ffd600"
                    : "#ffffff"
                }}
              >
                {wishlist.includes(product.id) ? "♥" : "♡"}
              </button>

              {/* LOCAL PRODUCT IMAGE */}

              <Link
                to={`/product/${product.id}`}
                className="store-product-visual"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="store-product-image"
                  loading="lazy"
                />
              </Link>

              {/* PRODUCT INFORMATION */}

              <div className="store-card-info">
                <small>{product.category}</small>

                <h3>{product.name}</h3>

                <p className="store-rating">
                  ★ {product.rating} / 5
                </p>

                <div className="store-price">
                  <strong>{formatPrice(product.price)}</strong>

                  <del>{formatPrice(product.oldPrice)}</del>
                </div>

                <div className="store-card-actions">
                  <Link to={`/product/${product.id}`}>
                    View Details
                  </Link>

                  <button
                    onClick={() => handleAddToCart(product)}
                  >
                    + Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* EMPTY RESULTS */}

        {filtered.length === 0 && (
          <div className="store-empty">
            <span>⌕</span>

            <h2>No products found</h2>

            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSort("featured");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* NOTIFICATION */}

        {notification && (
          <div className="store-notification" role="status">
            <span>✓</span>
            {notification}
          </div>
        )}

      </main>
    </>
  );
}
