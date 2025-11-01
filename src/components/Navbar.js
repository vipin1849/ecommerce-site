import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaUser,
  FaStore,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState("Location not set");

  return (
    <nav className="navbar">
      {/* Left Section: Logo */}
      <div className="nav-left">
        <Link to="/" className="logo">
          <span className="flip">Flip</span>
          <span className="kart">kart</span>
          <span className="plus"> Explore Plus ✨</span>
        </Link>
      </div>

      {/* Right Section */}
      <div className={`nav-right ${menuOpen ? "active" : ""}`}>
        <div className="location">
          <FaMapMarkerAlt />
          <span>{location}</span>
          <button
            onClick={() => setLocation("Delhi, India")}
            className="set-location"
          >
            Select delivery location
          </button>
        </div>

        <Link to="/seller" className="seller">
          <FaStore /> Become a Seller
        </Link>

        <Link to="/login" className="login">
          <FaUser /> Login
        </Link>

        <Link to="/cart" className="cart">
          <FaShoppingCart />
          <span className="cart-badge">1</span>
        </Link>
      </div>

      {/* Hamburger moved to the right side */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;
