
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice,
  } = useContext(CartContext);

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2>Your Cart is Empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button onClick={() => navigate("/categories")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: "40px",
      minHeight: "100vh",
      background: "#fffafc",
    }}>
      <h2 style={{ textAlign: "center", color: "#be185d" }}>
        Your Shopping Cart
      </h2>

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
            background: "white",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          <img
  src={
    item.image ||
    item.productImage ||
    item.images?.[0] ||
    item.customization?.generatedImage
  }
  alt={item.name}
  style={{
    width: "130px",
    height: "140px",
    objectFit: "contain",
    background: "#f9f5f7",
  }}
/>

          <div style={{ flex: 1 }}>
            <h3>{item.name}</h3>

            {item.isCustomized && (
              <p style={{ color: "#be185d" }}>
                Customized Design
              </p>
            )}

            <p>Price: ₹{Number(item.price).toLocaleString("en-IN")}</p>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
            </div>

            <p>
              Subtotal: ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
            </p>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}

      <div style={{
        textAlign: "right",
        background: "white",
        padding: "25px",
        borderRadius: "12px",
      }}>
        <h2>
          Total: ₹{Number(totalPrice).toLocaleString("en-IN")}
        </h2>

        <button
          onClick={() => navigate("/categories")}
          style={{
            padding: "12px 20px",
            marginRight: "10px",
            border: "1px solid #be185d",
            background: "white",
            color: "#be185d",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Continue Shopping
        </button>

        <button
          onClick={() => navigate("/checkout")}
          style={{
            padding: "12px 25px",
            background: "#be185d",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default CartPage;
