
import { Routes, Route } from "react-router-dom";

import Home from "../Components/Home";
import About from "../Components/About";
import Products from "../Components/Products";
import ProductDetails from "../Components/ProductDetails";
import Wishlist from "../Components/Wishlist";
import Contact from "../Components/Contact";
import Login from "../Components/Login";
import Cart from "../Components/Cart";
import FAQ from "../Components/FAQ";
import Checkout from "../Components/Checkout";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  );
}

export default AppRoutes;
