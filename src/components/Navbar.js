import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
      <Link to="/shop" style={{ margin: "10px", color: "white" }}>Shop</Link>
      <Link to="/cart" style={{ margin: "10px", color: "white" }}>Cart</Link>
      <Link to="/dashboard" style={{ margin: "10px", color: "white" }}>Dashboard</Link>
      <Link to="/profile" style={{ margin: "10px", color: "white" }}>Profile</Link>
    </nav>
  );
}

export default Navbar;
