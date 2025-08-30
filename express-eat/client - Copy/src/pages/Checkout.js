// src/pages/Checkout.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Checkout.css";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = location.state || { cart: [] };

  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      setMessage("Please enter your address.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/orders", {
        items: cart,
        address,
        total,
      });

      setMessage("✅ Order placed successfully! Redirecting to homepage...");
      setTimeout(() => {
        navigate("/");
      }, 3000);
    } catch (error) {
      console.error("Error placing order:", error);
      setMessage("❌ Failed to place order. Please try again.");
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="order-summary">
        <h3>Order Summary</h3>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </li>
            ))}
          </ul>
        )}
        <hr />
        <div className="total">
          <strong>Total:</strong>
          <strong>₹{total}</strong>
        </div>
      </div>

      <div className="address-section">
        <label htmlFor="address">Enter Delivery Address:</label>
        <textarea
          id="address"
          rows="4"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter full address here"
        />
      </div>
      <select>
       
        <option value="Cash on Delivery">Cash on Delivery</option>
        <option value="UPI">UPI</option>
        <option value="Credit Card">Credit Card</option>
        <option value="Debit Card">Debit Card</option>
      </select>

      <button className="place-order-btn" onClick={handlePlaceOrder}>
        Place Order
      </button>

      {message && (
        <div
          className={`message ${message.includes("✅") ? "success" : "error"}`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
