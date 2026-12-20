
import { Link } from "react-router-dom";

// Jeans 1
import jeans1_front from "../assets/images/Jeans/jeans1/front.jpg";

// Jeans 2
import jeans2_front from "../assets/images/Jeans/jeans2/front.jpg";

// Jeans 3
import jeans3_front from "../assets/images/Jeans/jeans3/front.jpg";

// Jeans 4
import jeans4_front from "../assets/images/Jeans/jeans4/front.jpg";

// Jeans 5
import jeans5_front from "../assets/images/Jeans/jeans5/front.jpg";

// Jeans 6
import jeans6_front from "../assets/images/Jeans/jeans6/front.jpg";

function JeansPage() {
  const products = [
    {
      id: 301,
      name: "Classic Blue Straight Fit Jeans",
      price: 1299,
      image: jeans1_front,
    },
    {
      id: 302,
      name: "Black Slim Fit Jeans",
      price: 1399,
      image: jeans2_front,
    },
    {
      id: 303,
      name: "Light Blue Wide Leg Jeans",
      price: 1499,
      image: jeans3_front,
    },
    {
      id: 304,
      name: "Dark Blue High Waist Jeans",
      price: 1599,
      image: jeans4_front,
    },
    {
      id: 305,
      name: "Casual Baggy Fit Jeans",
      price: 1699,
      image: jeans5_front,
    },
    {
      id: 306,
      name: "Trendy Flared Jeans",
      price: 1799,
      image: jeans6_front,
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Jeans Collection
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div key={product.id} style={{ textAlign: "center" }}>
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "contain",
                  borderRadius: "10px",
                  backgroundColor: "#f5f5f5",
                }}
              />
            </Link>

            <h3>{product.name}</h3>
            <p>₹ {product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JeansPage;
