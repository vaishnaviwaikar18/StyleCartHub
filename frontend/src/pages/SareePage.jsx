import { useState } from "react";
import { Link } from "react-router-dom";

import saree1_front from "../assets/images/Sarees/saree1/front.jpg";
import saree2_front from "../assets/images/Sarees/saree2/front.jpg";
import saree3_front from "../assets/images/Sarees/saree3/front.jpg";
import saree4_front from "../assets/images/Sarees/saree4/front.jpg";
import saree5_front from "../assets/images/Sarees/saree5/front.jpg";
import saree6_front from "../assets/images/Sarees/saree6/front.jpg";

function SareePage() {

  const products = [
    { id: 1, name: "Red Silk Saree", price: 2500, image: saree1_front },
    { id: 2, name: "Blue Cotton Saree", price: 1800, image: saree2_front },
    { id: 3, name: "Green Chiffon Saree", price: 2200, image: saree3_front },
    { id: 4, name: "Pink Designer Saree", price: 3000, image: saree4_front },
    { id: 5, name: "Yellow Party Saree", price: 2700, image: saree5_front },
    { id: 6, name: "Black Elegant Saree", price: 3200, image: saree6_front },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Saree Collection
      </h1>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <div key={product.id} style={{ textAlign: "center" }}>
            
            {/* CLICK → GO TO DETAIL PAGE */}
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

export default SareePage;