import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../components/Navbar.css";

export default function Navbar() {
  const [username, setUsername] = useState("");

 

  return (
    <nav className="navbar">
      <h2 className="logo">Express Eat</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/order">Order</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/login">Login</Link>
       
      </div>
    </nav>
  );
}
