import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();

  // cart stored as ARRAY (same as Packages.jsx)
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  // ❌ Remove item from cart
  const removeFromCart = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 💰 Calculate total price
  const totalPrice = cart.reduce((total, item) => {
    const priceNumber = Number(item.price.replace(/[₹,]/g, ""));
    return total + priceNumber;
  }, 0);

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center" }}>Cart is Empty 🛒</h2>;
  }

  return (
    <div className="cart-page">
      <h1>🛒 Your Cart</h1>

      {cart.map(item => (
        <div className="cart-card" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div>
            <h2>{item.name}</h2>
            <p>{item.details}</p>
            <h4>Duration: {item.days}</h4>
            <h3>Price: {item.price}</h3>

            <div style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: "#e63946",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                ❌ Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* 🧮 TOTAL + PAYMENT */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h2>Total: ₹{totalPrice.toLocaleString()}</h2>

        <button
          onClick={() => navigate("/payment")}
          style={{
            marginTop: "15px",
            background: "#1d3557",
            color: "#fff",
            border: "none",
            padding: "12px 30px",
            borderRadius: "25px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          💳 Proceed to Payment
        </button>
      </div>
    </div>
  );
}
