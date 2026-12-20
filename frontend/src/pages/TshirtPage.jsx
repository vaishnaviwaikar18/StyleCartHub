
import React from "react";
import { useNavigate } from "react-router-dom";

import tshirt1Front from "../assets/images/Tshirts/tshirt1/front.jpg";
import tshirt2Front from "../assets/images/Tshirts/tshirt2/front.jpg";
import tshirt3Front from "../assets/images/Tshirts/tshirt3/front.jpg";
import tshirt4Front from "../assets/images/Tshirts/tshirt4/front.jpg";
import tshirt5Front from "../assets/images/Tshirts/tshirt5/front.jpg";
import tshirt6Front from "../assets/images/Tshirts/tshirt6/front.jpg";

const products = [
  {
    id: 501,
    name: "Classic Casual T-Shirt",
    price: 599,
    image: tshirt1Front,
  },
  {
    id: 502,
    name: "Trendy Printed T-Shirt",
    price: 699,
    image: tshirt2Front,
  },
  {
    id: 503,
    name: "Everyday Comfort T-Shirt",
    price: 499,
    image: tshirt3Front,
  },
  {
    id: 504,
    name: "Premium Casual T-Shirt",
    price: 799,
    image: tshirt4Front,
  },
  {
    id: 505,
    name: "Modern Style T-Shirt",
    price: 649,
    image: tshirt5Front,
  },
  {
    id: 506,
    name: "Urban Fashion T-Shirt",
    price: 899,
    image: tshirt6Front,
  },
];

function TshirtPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>T-Shirt Collection</h1>

      <p style={styles.subtitle}>
        Explore comfortable and stylish everyday T-shirts.
      </p>

      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>

            {/* FRONT IMAGE ONLY */}
            <img
              src={product.image}
              alt={product.name}
              style={styles.mainImage}
            />

            {/* PRODUCT DETAILS */}
            <div style={styles.details}>
              <h3>{product.name}</h3>

              <p style={styles.price}>
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <button
                style={styles.button}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View Product
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px 5%",
    background: "#fff",
    minHeight: "100vh",
  },

  heading: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: "35px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px",
  },

  card: {
    border: "1px solid #eee",
    borderRadius: "10px",
    overflow: "hidden",
    background: "#fff",
    transition: "0.3s",
  },

  mainImage: {
    width: "100%",
    height: "380px",
    objectFit: "contain",
    background: "#f8f8f8",
    display: "block",
  },

  details: {
    padding: "15px",
  },

  price: {
    fontSize: "19px",
    fontWeight: "bold",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#222",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default TshirtPage;
