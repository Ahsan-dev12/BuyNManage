import { Link } from "react-router-dom";
import React, { useContext, useState } from "react";
import { MyContext } from "../Context/CartContext";
import "./Header.css";

function Header({ query, setQuery }) {
  const { cartItem } = useContext(MyContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">E-Commerce</Link>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="bi bi-list"></i>
        </div>

        {/* Nav + Search + Cart */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
         

          {/* Search Bar */}
          <div className="searchbar">
            <input
              type="search"
              placeholder="Search here..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Cart */}
         
        </nav>
         <Link to="/cart" className="cart-icon">
            <i className="bi bi-cart3"></i>
            {cartItem.length > 0 && (
              <span className="cart-badge">{cartItem.length}</span>
            )}
          </Link>
      </div>
    </header>
  );
}

export default Header;
