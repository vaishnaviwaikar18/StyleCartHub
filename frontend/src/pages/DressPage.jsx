
import React from "react";
import { useNavigate } from "react-router-dom";

import dress1Front from "../assets/images/Dresses/dress1/front.jpg";
import dress2Front from "../assets/images/Dresses/dress2/front.jpg";
import dress3Front from "../assets/images/Dresses/dress3/front.jpg";
import dress4Front from "../assets/images/Dresses/dress4/front.jpg";
import dress5Front from "../assets/images/Dresses/dress5/front.jpg";
import dress6Front from "../assets/images/Dresses/dress6/front.jpg";

const products = [
  {
    id: 601,
    name: "Elegant Party Wear Dress",
    price: 1999,
    image: dress1Front,
  },
  {
    id: 602,
    name: "Classic Western Dress",
    price: 1799,
    image: dress2Front,
  },
  {
    id: 603,
    name: "Floral Printed Dress",
    price: 1499,
    image: dress3Front,
  },
  {
    id: 604,
    name: "Premium Casual Dress",
    price: 2199,
    image: dress4Front,
  },
  {
    id: 605,
    name: "Modern Fashion Dress",
    price: 1899,
    image: dress5Front,
  },
  {
    id: 606,
    name: "Designer Collection Dress",
    price: 2499,
    image: dress6Front,
  },
];

function DressPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Dress Collection</h1>

      <p style={styles.subtitle}>
        Find your perfect look for every occasion.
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

export default DressPage;
