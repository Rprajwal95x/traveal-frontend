import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const cartCount = 0;

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span className="plane">✈️</span>
          <h2>TravelWorld</h2>
        </div>

        <div className="menu-icon" onClick={() => setOpen(!open)}>
          ☰
        </div>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li><Link to="/home" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/About" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link to="/packages" onClick={() => setOpen(false)}>Packages</Link></li>
          <li><Link to="/gallery" onClick={() => setOpen(false)}>Gallery</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>

        <Link to="/cart" className="cart">
          🛒 <span className="cart-count">{cartCount}</span>
        </Link>
      </nav>

      
      
    </>
  );
}
