
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" onClick={closeMenu}>
        StyleCartHub
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/categories" onClick={closeMenu}>Shop</Link>
        <Link to="/my-customizations" onClick={closeMenu}>
          My Customizations
        </Link>
        <Link to="/my-orders" onClick={closeMenu}>My Orders</Link>

        <Link to="/cart" className="cart-link" onClick={closeMenu}>
          Cart
          {totalItems > 0 && (
            <span className="cart-count">{totalItems}</span>
          )}
        </Link>

        {!user ? (
          <Link to="/login" onClick={closeMenu}>Login</Link>
        ) : (
          <div className="navbar-user">
            <img
              src={
                user.avatar ||
                "https://ui-avatars.com/api/?name=" +
                  encodeURIComponent(user.name || "User") +
                  "&background=db2777&color=fff"
              }
              alt="User avatar"
            />
            <span>{user.name}</span>
            <button
              className="logout-button"
              onClick={() => {
                logout();
                closeMenu();
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
