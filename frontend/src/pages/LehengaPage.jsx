
import React from "react";
import { useNavigate } from "react-router-dom";

import lehenga1Front from "../assets/images/Lehengas/lehenga1/front.jpg";
import lehenga2Front from "../assets/images/Lehengas/lehenga2/front.jpg";
import lehenga3Front from "../assets/images/Lehengas/lehenga3/front.jpg";
import lehenga4Front from "../assets/images/Lehengas/lehenga4/front.jpg";
import lehenga5Front from "../assets/images/Lehengas/lehenga5/front.jpg";
import lehenga6Front from "../assets/images/Lehengas/lehenga6/front.jpg";

const products = [
  {
    id: 401,
    name: "Royal Bridal Lehenga",
    price: 8999,
    image: lehenga1Front,
  },
  {
    id: 402,
    name: "Traditional Designer Lehenga",
    price: 7499,
    image: lehenga2Front,
  },
  {
    id: 403,
    name: "Elegant Party Wear Lehenga",
    price: 6999,
    image: lehenga3Front,
  },
  {
    id: 404,
    name: "Embroidered Lehenga",
    price: 7999,
    image: lehenga4Front,
  },
  {
    id: 405,
    name: "Festive Collection Lehenga",
    price: 5999,
    image: lehenga5Front,
  },
  {
    id: 406,
    name: "Premium Designer Lehenga",
    price: 9999,
    image: lehenga6Front,
  },
];

function LehengaPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Lehenga Collection</h1>

      <p style={styles.subtitle}>
        Discover beautiful traditional and designer lehengas.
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

export default LehengaPage;
