
import { Link } from "react-router-dom";

// Import category images
import sareeImg from "../assets/images/saree.jpg";
import kurtaImg from "../assets/images/kurti.jpg";
import jeansImg from "../assets/images/jeans.jpg";
import kurtasetsImg from "../assets/images/kurtasets.jpg";
import tshirtImg from "../assets/images/tshirt.jpg";
import lehengaImg from "../assets/images/lehenga.jpg";
import dressImg from "../assets/images/dress.jpg";

function Categories() {
  const categories = [
    {
      name: "Sarees",
      image: sareeImg,
      path: "/saree",
    },
    {
      name: "Kurtas",
      image: kurtaImg,
      path: "/kurta",
    },
    {
      name: "Jeans",
      image: jeansImg,
      path: "/jeans",
    },
    {
      name: "Lehengas",
      image: lehengaImg,
      path: "/lehenga",
    },
    {
      name: "Kurta Sets",
      image: kurtasetsImg,
      path: "/kurtasets",
    },
    {
      name: "T-Shirts",
      image: tshirtImg,
      path: "/tshirt",
    },
    {
      name: "Dresses",
      image: dressImg,
      path: "/dress",
    },
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>SHOP BY CATEGORY</h2>

      <div style={styles.grid}>
        {categories.map((category) => (
          <div key={category.path} style={styles.card}>
            <Link to={category.path} style={styles.link}>
              <img
                src={category.image}
                alt={category.name}
                style={styles.image}
              />
              <h3 style={styles.categoryName}>{category.name}</h3>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px 60px",
    backgroundColor: "#fff",
  },

  heading: {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "40px",
    letterSpacing: "2px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "30px",
  },

  card: {
    textAlign: "center",
    backgroundColor: "#fff",
    padding: "10px",
    borderRadius: "10px",
    overflow: "hidden",
  },

  link: {
    textDecoration: "none",
    color: "inherit",
  },

  image: {
    width: "100%",
    height: "350px",
    objectFit: "contain",
    backgroundColor: "#f9f9f9",
    transition: "transform 0.4s",
  },

  categoryName: {
    marginTop: "10px",
    color: "#111",
    fontSize: "18px",
  },
};

export default Categories;
