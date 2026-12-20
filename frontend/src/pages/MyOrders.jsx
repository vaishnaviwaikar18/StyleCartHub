
import { useEffect, useState } from "react";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      setOrders(savedOrders.reverse());
    } catch (error) {
      console.error("Unable to load orders:", error);
      setOrders([]);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>My Orders</h1>

      <p style={styles.subtitle}>
        Track and view your purchased products.
      </p>

      {orders.length === 0 ? (
        <div style={styles.empty}>
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
        </div>
      ) : (
        <div style={styles.container}>
          {orders.map((order) => (
            <div key={order.orderId} style={styles.orderCard}>

              <div style={styles.orderHeader}>
                <div>
                  <h3>Order #{order.orderId}</h3>
                  <p>{formatDate(order.orderDate)}</p>
                </div>

                <span style={styles.status}>
                  {order.status || "Placed"}
                </span>
              </div>

              <hr />

              {order.items?.map((item, index) => {
                const image =
                  item.image ||
                  item.productImage ||
                  item.images?.[0] ||
                  item.customization?.generatedImage;

                return (
                  <div
                    key={`${item.id}-${index}`}
                    style={styles.product}
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={item.name}
                        style={styles.image}
                      />
                    ) : (
                      <div style={styles.noImage}>
                        No Image
                      </div>
                    )}

                    <div>
                      <h3>{item.name}</h3>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{Number(item.price)}</p>
                      <strong>
                        Subtotal: ₹
                        {Number(item.price) * Number(item.quantity)}
                      </strong>
                    </div>
                  </div>
                );
              })}

              <hr />

              <div style={styles.details}>
                <h3>Delivery Details</h3>
                <p>
                  <strong>Name:</strong>{" "}
                  {order.customer?.fullName}
                </p>
                <p>
                  <strong>Phone:</strong>{" "}
                  {order.customer?.phone}
                </p>
                <p>
                  <strong>Address:</strong>{" "}
                  {order.customer?.address},{" "}
                  {order.customer?.city} -{" "}
                  {order.customer?.pincode}
                </p>
                <p>
                  <strong>Payment:</strong>{" "}
                  {order.paymentMethod}
                </p>
              </div>

              <h2 style={styles.total}>
                Total: ₹{Number(order.totalAmount).toLocaleString("en-IN")}
              </h2>
            </div>
          ))}
        </div>
      )}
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
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "35px",
  },

  container: {
    maxWidth: "1000px",
    margin: "auto",
  },

  orderCard: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0 3px 15px rgba(0,0,0,0.08)",
  },

  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  },

  status: {
    background: "#dcfce7",
    color: "#166534",
    padding: "8px 15px",
    borderRadius: "20px",
    fontWeight: "bold",
  },

  product: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
    padding: "20px 0",
    borderBottom: "1px solid #eee",
  },

  image: {
    width: "110px",
    height: "120px",
    objectFit: "contain",
    background: "#faf5f7",
    borderRadius: "8px",
  },

  noImage: {
    width: "110px",
    height: "120px",
    display: "grid",
    placeItems: "center",
    background: "#faf5f7",
    color: "#777",
  },

  details: {
    lineHeight: "1.8",
  },

  total: {
    textAlign: "right",
    color: "#be185d",
    marginTop: "20px",
  },

  empty: {
    textAlign: "center",
    marginTop: "80px",
  },
};

export default MyOrders;
