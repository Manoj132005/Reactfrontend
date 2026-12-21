import React, { useState } from "react";
import Navbar from "./Navbar";
import "./Pages.css";

const products = [
  { id: 1, name: "Premium Laptop", category: "Laptops", price: "₹65,999", icon: "💻" },
  { id: 2, name: "Smartphone Pro", category: "Phones", price: "₹29,999", icon: "📱" },
  { id: 3, name: "Wireless Headphones", category: "Audio", price: "₹3,499", icon: "🎧" },
  { id: 4, name: "Smart Watch", category: "Wearables", price: "₹4,999", icon: "⌚" },
  { id: 5, name: "Digital Camera", category: "Cameras", price: "₹24,999", icon: "📷" },
  { id: 6, name: "Gaming Controller", category: "Gaming", price: "₹2,999", icon: "🎮" },
  { id: 7, name: "Bluetooth Speaker", category: "Audio", price: "₹1,999", icon: "🔊" },
  { id: 8, name: "Wireless Mouse", category: "Accessories", price: "₹899", icon: "🖱️" }
];

export default function Products() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All", "Laptops", "Phones", "Audio",
    "Wearables", "Cameras", "Gaming", "Accessories"
  ];

  const filteredProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  return (
    <>
      <Navbar />

      <section className="page-banner">
        <h1>Our <span>Products</span></h1>
        <p>Explore the latest gadgets and electronics.</p>
      </section>

      <section className="products-container">
        <h2>Explore Our Collection</h2>

        <div className="filter-buttons">
          {categories.map(item => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="pages-product-grid">
          {filteredProducts.map(product => (
            <div className="pages-product-card" key={product.id}>
              <div className="pages-product-image">{product.icon}</div>
              <div className="pages-product-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <h3>{product.price}</h3>
                <button onClick={() => alert("Product added to demo cart!")}>
                  Add to Cart +
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}