import React, { useState } from "react";
import Navbar from "./Navbar";
import "./Pages.css";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("This is a demonstration. Backend authentication is not connected.");
  };

  return (
    <>
      <Navbar />

      <section className="account-container">
        <div className="account-box">

          <h1>Electro<span>Store</span></h1>
          <h2>
            {activeTab === "login" && "Welcome Back"}
            {activeTab === "signup" && "Create Account"}
            {activeTab === "forgot" && "Reset Password"}
          </h2>

          <div className="account-tabs">
            <button onClick={() => setActiveTab("login")}>Login</button>
            <button onClick={() => setActiveTab("signup")}>Signup</button>
            <button onClick={() => setActiveTab("forgot")}>Forgot</button>
          </div>

          <form onSubmit={handleSubmit}>

            {activeTab === "signup" && (
              <>
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" required />
              </>
            )}

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            {activeTab !== "forgot" && (
              <>
                <label>Password</label>
                <input type="password" placeholder="Enter password" required />
              </>
            )}

            {activeTab === "signup" && (
              <>
                <label>Confirm Password</label>
                <input type="password" placeholder="Confirm password" required />
              </>
            )}

            <button type="submit">
              {activeTab === "login" && "Login"}
              {activeTab === "signup" && "Create Account"}
              {activeTab === "forgot" && "Send Reset Link"}
            </button>

          </form>

          <p className="account-note">
            Your electronics shopping destination!
          </p>

        </div>
      </section>
    </>
  );
}