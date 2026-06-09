// Navbar.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { CartContext } from "./CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const initial = user?.displayName?.charAt(0)?.toUpperCase() ||
                  user?.email?.charAt(0)?.toUpperCase() || "U";
  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <header className="navbar">
      <div className="logo-section">
        <div className="logo-mark">🍕</div>
        <h2>Food Express</h2>
      </div>

      <nav className="nav-links">
        <Link to="/">Menu</Link>
        <Link to="/orders">Order History</Link>
        <Link to="/contact">Support</Link>

        <div className="nav-sep" />

        <Link to="/cart" className="cart-pill">
          🛒 Cart
          {totalItems > 0 && (
            <span className="cart-pill-badge">{totalItems}</span>
          )}
        </Link>

        {user && (
          <>
            <div className="nav-user">
              <div className="user-av">{initial}</div>
              <span>Hi, {displayName}</span>
            </div>
            <button className="logout-btn" onClick={logout}>
              Sign Out
            </button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;