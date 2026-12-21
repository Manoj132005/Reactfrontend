
import React, { useMemo, useState } from "react";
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

  const categories = [
    "All", "Laptops", "Mobiles", "Audio",
    "Wearables", "Cameras", "Gaming", "Accessories"
  ];

  const filtered = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, category, sort]);

  const handleWishlist = (id) => {
    setWishlist(toggleWishlist(id));
  };

  return (
    <>
      <Navbar />
      <main className="store-page">
        <section className="store-heading">
          <span className="store-eyebrow">THE ELECTROSTORE COLLECTION</span>
          <h1>Find Your Next <span>Upgrade.</span></h1>
          <p>Explore technology designed for your everyday life.</p>
        </section>

        <section className="store-toolbar">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
          />

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="featured">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </section>

        <section className="store-categories">
          {categories.map(item => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </section>

        <div className="store-results">
          <h2>Our Products</h2>
          <span>{filtered.length} products found</span>
        </div>

        <section className="store-grid">
          {filtered.map(product => (
            <article className="store-card" key={product.id}>
              <span className="store-badge">{product.badge}</span>

              <button
                className="store-heart"
                onClick={() => handleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                {wishlist.includes(product.id) ? "♥" : "♡"}
              </button>

              <Link to={`/product/${product.id}`} className="store-product-visual">
                <span>{product.icon}</span>
              </Link>

              <div className="store-card-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <p className="store-rating">★ {product.rating} / 5</p>

                <div className="store-price">
                  <strong>{formatPrice(product.price)}</strong>
                  <del>{formatPrice(product.oldPrice)}</del>
                </div>

                <div className="store-card-actions">
                  <Link to={`/product/${product.id}`}>View Details</Link>
                  <button onClick={() => {
                    addToCart(product.id);
                    alert("Added to cart!");
                  }}>
                    + Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {filtered.length === 0 && (
          <div className="store-empty">
            <span>🔎</span>
            <h2>No products found</h2>
            <p>Try another search or category.</p>
            <button onClick={() => {
              setSearch("");
              setCategory("All");
            }}>Clear Filters</button>
          </div>
        )}
      </main>
    </>
  );
}
