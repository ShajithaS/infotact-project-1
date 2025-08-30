// src/pages/Home.js

import React from "react";
import "./Home.css";
import heroImage from "../assets/food-banner.jpg"; // make sure to use a real image URL or place a valid image in assets folder

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-text">
          <h1>Welcome to ExpressEat 🍱</h1>
          <p>Your favourite dishes delivered to your doorstep in no time!</p>
        </div>
        <img src={heroImage} alt="Delicious food" className="hero-image" />
      </section>

      <section className="features-section">
        <div className="feature-card">
          <h2>📍 We cover Greater Chennai Area</h2>
          <p>From Marina to Mahabalipuram — we’ve got your cravings covered.</p>
        </div>
        <div className="feature-card">
          <h2>👨‍👩‍👧‍👦 Trusted by 50,000+ users</h2>
          <p>Our customers love us — and keep coming back for more!</p>
        </div>
        <div className="feature-card">
          <h2>💸 Zero App Service Charges</h2>
          <p>Enjoy your food without worrying about extra app fees.</p>
        </div>
      </section>

      <section className="download-section">
        <h2>Download Our App</h2>
        <p>Order food in just a few taps, anytime and anywhere.</p>
        <button className="download-btn">Download Now</button>
      </section>
    </div>
  );
}
