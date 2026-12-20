
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        backgroundColor: "#000",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2>StyleCartHub</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#fff" }}>
          Home
        </Link>

        <Link to="/categories" style={{ color: "#fff" }}>
          Shop
        </Link>

        <Link to="/my-customizations" style={{ color: "#fff" }}>
          My Customizations
        </Link>

        <Link to="/my-orders" style={{ color: "#fff" }}>
          My Orders
        </Link>

        <Link to="/cart" style={{ color: "#fff", position: "relative" }}>
          Cart

          {totalItems > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-10px",
                backgroundColor: "red",
                color: "#fff",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {totalItems}
            </span>
          )}
        </Link>

        {!user ? (
          <Link to="/login" style={{ color: "#fff" }}>
            Login
          </Link>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
           <img
  src={user.avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(user.name || "User") + "&background=db2777&color=fff"}
  alt="avatar"
  style={{
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    objectFit: "cover",
  }}
/>
            <span>{user.name}</span>

            <button
              onClick={logout}
              style={{
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "red",
                border: "none",
                color: "#fff",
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
