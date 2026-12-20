
import { Link } from "react-router-dom";

// Kurta Set 1
import kurtaSet1_front from "../assets/images/KurtaSets/kurtaset1/front.jpg";

// Kurta Set 2
import kurtaSet2_front from "../assets/images/KurtaSets/kurtaset2/front.jpg";

// Kurta Set 3
import kurtaSet3_front from "../assets/images/KurtaSets/kurtaset3/front.jpg";

// Kurta Set 4
import kurtaSet4_front from "../assets/images/KurtaSets/kurtaset4/front.jpg";

// Kurta Set 5
import kurtaSet5_front from "../assets/images/KurtaSets/kurtaset5/front.jpg";

// Kurta Set 6
import kurtaSet6_front from "../assets/images/KurtaSets/kurtaset6/front.jpg";

function KurtaSetsPage() {
  const products = [
    {
      id: 201,
      name: "Pink Embroidered Kurta Set",
      price: 1500,
      image: kurtaSet1_front,
    },
    {
      id: 202,
      name: "Elegant Printed Kurta Set",
      price: 1800,
      image: kurtaSet2_front,
    },
    {
      id: 203,
      name: "Traditional Cotton Kurta Set",
      price: 1200,
      image: kurtaSet3_front,
    },
    {
      id: 204,
      name: "Designer Party Kurta Set",
      price: 2200,
      image: kurtaSet4_front,
    },
    {
      id: 205,
      name: "Floral Anarkali Kurta Set",
      price: 2000,
      image: kurtaSet5_front,
    },
    {
      id: 206,
      name: "Classic Ethnic Kurta Set",
      price: 1700,
      image: kurtaSet6_front,
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Kurta Sets Collection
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

export default KurtaSetsPage;
