
import { Link } from "react-router-dom";

import kurta1_front from "../assets/images/Kurtas/kurta1/front.jpg";
import kurta2_front from "../assets/images/Kurtas/kurta2/front.jpg";
import kurta3_front from "../assets/images/Kurtas/kurta3/front.jpg";
import kurta4_front from "../assets/images/Kurtas/kurta4/front.jpg";
import kurta5_front from "../assets/images/Kurtas/kurta5/front.jpg";
import kurta6_front from "../assets/images/Kurtas/kurta6/front.jpg";

function KurtaPage() {
  const products = [
    { id: 101, name: "Pink Embroidered Kurta", price: 1500, image: kurta1_front },
    { id: 102, name: "Blue Cotton Kurta", price: 1200, image: kurta2_front },
    { id: 103, name: "Black Designer Kurta", price: 1800, image: kurta3_front },
    { id: 104, name: "White Floral Kurta", price: 1400, image: kurta4_front },
    { id: 105, name: "Green Ethnic Kurta", price: 1600, image: kurta5_front },
    { id: 106, name: "Yellow Party Wear Kurta", price: 2000, image: kurta6_front },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Kurta Collection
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
                  objectFit: "cover",
                  borderRadius: "10px",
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

export default KurtaPage;
