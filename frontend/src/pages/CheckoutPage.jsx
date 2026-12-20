
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function CheckoutPage() {
  const { cartItems, totalPrice } = useContext(CartContext);
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState("");
  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    if (!selectedMethod) {
      alert("Please select a payment method");
      return;
    }

    if (!/^\d{10}$/.test(customer.phone)) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    if (!/^\d{6}$/.test(customer.pincode)) {
      alert("Please enter a valid 6-digit PIN code");
      return;
    }

    const order = {
      orderId: "SCH" + Date.now(),
      customer,
      items: cartItems,
      totalAmount: totalPrice,
      paymentMethod: selectedMethod,
      orderDate: new Date().toISOString(),
      status: "Placed",
    };

    const previousOrders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, order])
    );

    alert("Order placed successfully!");

    navigate("/");
  };

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate("/categories")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Checkout</h1>

      <form onSubmit={handleOrder}>
        <div style={styles.layout}>

          {/* CUSTOMER DETAILS */}
          <div style={styles.card}>
            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={customer.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              style={styles.input}
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={customer.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              maxLength="10"
              required
              style={styles.input}
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              style={styles.input}
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              value={customer.address}
              onChange={handleChange}
              placeholder="House number, street, area"
              required
              style={styles.textarea}
            />

            <label>City</label>
            <input
              type="text"
              name="city"
              value={customer.city}
              onChange={handleChange}
              placeholder="Enter city"
              required
              style={styles.input}
            />

            <label>PIN Code</label>
            <input
              type="text"
              name="pincode"
              value={customer.pincode}
              onChange={handleChange}
              placeholder="6-digit PIN code"
              maxLength="6"
              required
              style={styles.input}
            />
          </div>

          {/* ORDER SUMMARY */}
          <div style={styles.card}>
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div key={item.id} style={styles.product}>
                <img
                  src={
                    item.image ||
                    item.productImage ||
                    item.images?.[0] ||
                    item.customization?.generatedImage
                  }
                  alt={item.name}
                  style={styles.image}
                />

                <div style={{ flex: 1 }}>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                    Price: ₹{Number(item.price)}
                  </p>
                  <strong>
                    Subtotal: ₹
                    {Number(item.price) * item.quantity}
                  </strong>
                </div>
              </div>
            ))}

            <hr />

            <h2 style={styles.total}>
              Total: ₹{totalPrice}
            </h2>

            <h3>Payment Method</h3>

            {["Cash on Delivery", "UPI", "Card Payment"].map(
              (method) => (
                <label key={method} style={styles.payment}>
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={selectedMethod === method}
                    onChange={(e) =>
                      setSelectedMethod(e.target.value)
                    }
                  />
                  {method}
                </label>
              )
            )}

            <button type="submit" style={styles.orderButton}>
              Place Order
            </button>

            <button
              type="button"
              onClick={() => navigate("/cart")}
              style={styles.backButton}
            >
              Back to Cart
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "35px",
    background: "#fff7fa",
  },

  heading: {
    textAlign: "center",
    color: "#be185d",
    marginBottom: "30px",
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "25px",
    maxWidth: "1200px",
    margin: "auto",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.08)",
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0 18px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    boxSizing: "border-box",
  },

  textarea: {
    width: "100%",
    height: "90px",
    padding: "12px",
    margin: "8px 0 18px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    boxSizing: "border-box",
  },

  product: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #eee",
  },

  image: {
    width: "90px",
    height: "100px",
    objectFit: "contain",
    background: "#faf5f7",
    borderRadius: "6px",
  },

  total: {
    textAlign: "right",
    color: "#be185d",
    margin: "25px 0",
  },

  payment: {
    display: "flex",
    gap: "10px",
    margin: "15px 0",
    cursor: "pointer",
  },

  orderButton: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    background: "#be185d",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "16px",
  },

  backButton: {
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    background: "white",
    color: "#be185d",
    border: "1px solid #be185d",
    borderRadius: "7px",
    cursor: "pointer",
  },

  empty: {
    textAlign: "center",
    marginTop: "100px",
  },
};

export default CheckoutPage;
