import React from 'react'
import { Link } from "react-router-dom";
import "./Home.css";
function Home() {
return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Welcome to Our Store</h1>
        <p>Discover amazing products at unbeatable prices</p>
        <div id="btn-grp">
          <Link to="/products" className="hero-btn">Shop Now</Link>
           <Link to="/login" className="hero-btn">Adim View</Link>
        </div>
        
      </div>
    </section>
  );
}

export default Home