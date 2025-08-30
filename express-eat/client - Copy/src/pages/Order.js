// src/pages/Order.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Order.css";

// Add image URLs for each item
const menu = [
  {
    id: 1,
    name: "Pizza",
    price: 250,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/1200px-Pizza-3007395.jpg"
  },
  {
    id: 2,
    name: "Burger",
    price: 150,
    image: "https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop&dm=1749310239&s=463b18fc3bb51dc5d96e866c848527c4"
  },
  {
    id: 3,
    name: "Biryani",
    price: 300,
    image: "https://suhana.com/cdn/shop/articles/500-x-380-Biryani.png?v=1709544702"
  },
  {
    id: 4,
    name: "Pasta",
    price: 200,
    image: "https://www.spicebangla.com/wp-content/uploads/2024/08/Spicy-Pasta-recipe-optimised-scaled.webp"
  },
  {
    id: 5,
    name: "Fried-Rice",
    price: 100,
    image: "https://www.maggi.in/sites/default/files/srh_recipes/2b6c70cac9704f656d3de960671f2f04.jpg"
  },
  {
    id: 6,
    name: "Shawarma",
    price: 90,
    image: "https://images.arla.com/recordid/A299C91F-5199-4329-9B9AEA35553BEBB3/picture.jpg?width=1200&height=630&mode=crop&format=jpg"
  },
  {
    id: 7,
    name: "Noodles",
    price: 100,
    image: "https://www.ohmyveg.co.uk/wp-content/uploads/2024/08/hakka-noodles.jpg"
  },
  {
    id: 8,
    name: "Sambar",
    price: 50,
    image: "https://www.icampinmykitchen.com/wp-content/uploads/2023/02/IMG_1875-500x500.jpg"
  },
  {
    id: 9,
    name: "Curd-Rice",
    price: 30,
    image: "https://www.yellowthyme.com/wp-content/uploads/2019/04/South-indian-curd-rice-08751.jpg"
  },
  {
    id: 10,
    name: "Dosa",
    price: 10,
    image: "https://www.mydelicious-recipes.com/home/images/120_1200_1200/mydelicious-recipes-masala-dosa-with-batter"
  }
];

export default function Order() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const addToCart = (item) => {
    const exists = cart.find((i) => i.id === item.id);
    if (exists) {
      setCart(
        cart.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    const updated = cart
      .map((i) => (i.id === itemId ? { ...i, qty: i.qty - 1 } : i))
      .filter((i) => i.qty > 0);
    setCart(updated);
  };

  const getTotal = () =>
    cart.reduce((total, item) => total + item.price * item.qty, 0);

  const goToCheckout = () => {
    navigate("/checkout", { state: { cart } });
  };

  return (
    <div className="order-container">
      <h2>🍽️ Order Your Favorite Food</h2>
      <p>Choose from our delicious menu items below!</p>

      <div className="menu">
        {menu.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="food-image" />
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart-summary">
          <h3>🛒 Your Cart</h3>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} × {item.qty} = ₹{item.qty * item.price}
                <button onClick={() => removeFromCart(item.id)}>➖</button>
              </li>
            ))}
          </ul>
          <h4>Total: ₹{getTotal()}</h4>
          <button className="checkout-button" onClick={goToCheckout}>
            Proceed to Checkout ➡️
          </button>
        </div>
      )}
    </div>
  );
}
