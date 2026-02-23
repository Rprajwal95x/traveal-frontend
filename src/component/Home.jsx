import React from 'react'
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
       <img
          src="https://cdn.analyticsvidhya.com/wp-content/uploads/2024/01/6345959-scaled.jpg"
          alt="Travel"
          className="hero-img"
        />

        <div className="home-overlay">
          <h1>Explore the World 🌍</h1>
          <p><strong>Best travel packages</strong> at affordable prices</p>
          <Link to="/packages" className="home-btn">
            View Packages
          </Link>
        </div>
    </div>
  )
}
