
import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";

// Existing Saree images
import saree1_front from "../assets/images/Sarees/saree1/front.jpg";
import saree1_back from "../assets/images/Sarees/saree1/back.jpg";
import saree1_left from "../assets/images/Sarees/saree1/left.jpg";
import saree1_right from "../assets/images/Sarees/saree1/right.jpg";

import saree2_front from "../assets/images/Sarees/saree2/front.jpg";
import saree2_back from "../assets/images/Sarees/saree2/back.jpg";
import saree2_left from "../assets/images/Sarees/saree2/left.jpg";
import saree2_right from "../assets/images/Sarees/saree2/right.jpg";

import saree3_front from "../assets/images/Sarees/saree3/front.jpg";
import saree3_back from "../assets/images/Sarees/saree3/back.jpg";
import saree3_left from "../assets/images/Sarees/saree3/left.jpg";
import saree3_right from "../assets/images/Sarees/saree3/right.jpg";

import saree4_front from "../assets/images/Sarees/saree4/front.jpg";
import saree4_back from "../assets/images/Sarees/saree4/back.jpg";
import saree4_left from "../assets/images/Sarees/saree4/left.jpg";
import saree4_right from "../assets/images/Sarees/saree4/right.jpg";

import saree5_front from "../assets/images/Sarees/saree5/front.jpg";
import saree5_back from "../assets/images/Sarees/saree5/back.jpg";
import saree5_left from "../assets/images/Sarees/saree5/left.jpg";
import saree5_right from "../assets/images/Sarees/saree5/right.jpg";

import saree6_front from "../assets/images/Sarees/saree6/front.jpg";
import saree6_back from "../assets/images/Sarees/saree6/back.jpg";
import saree6_left from "../assets/images/Sarees/saree6/left.jpg";
import saree6_right from "../assets/images/Sarees/saree6/right.jpg";

// Existing Kurta images
const kurtaImages = import.meta.glob(
  "../assets/images/Kurtas/Kurta*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

// Existing Kurta Set images
const kurtaSetImages = import.meta.glob(
  "../assets/images/KurtaSets/kurtaset*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

// Existing Jeans images
const jeansImages = import.meta.glob(
  "../assets/images/Jeans/jeans*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

// New collection images
const lehengaImages = import.meta.glob(
  "../assets/images/Lehengas/lehenga*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

const tshirtImages = import.meta.glob(
  "../assets/images/Tshirts/tshirt*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

const dressImages = import.meta.glob(
  "../assets/images/Dresses/dress*/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

// Get the four views of a product
function getImages(imageModules, folder, productFolder) {
  const base = `../assets/images/${folder}/${productFolder}`;

  return ["front", "back", "left", "right"]
    .map((view) => imageModules[`${base}/${view}.jpg`])
    .filter(Boolean);
}

// Create products for the new collections
function createCollectionProducts({
  imageModules,
  folder,
  prefix,
  idStart,
  category,
  names,
  priceStart,
}) {
  return Array.from({ length: 6 }, (_, index) => {
    const productFolder = `${prefix}${index + 1}`;

    return {
      id: idStart + index,
      name: names[index],
      price: priceStart + index * 100,
      category,
      images: getImages(imageModules, folder, productFolder),
    };
  });
}

const products = [
  // SAREE COLLECTION
  {
    id: 1,
    name: "Red Silk Saree",
    price: 2500,
    category: "saree",
    images: [saree1_front, saree1_back, saree1_left, saree1_right],
  },
  {
    id: 2,
    name: "Blue Cotton Saree",
    price: 1800,
    category: "saree",
    images: [saree2_front, saree2_back, saree2_left, saree2_right],
  },
  {
    id: 3,
    name: "Green Chiffon Saree",
    price: 2200,
    category: "saree",
    images: [saree3_front, saree3_back, saree3_left, saree3_right],
  },
  {
    id: 4,
    name: "Pink Designer Saree",
    price: 3000,
    category: "saree",
    images: [saree4_front, saree4_back, saree4_left, saree4_right],
  },
  {
    id: 5,
    name: "Yellow Party Saree",
    price: 2700,
    category: "saree",
    images: [saree5_front, saree5_back, saree5_left, saree5_right],
  },
  {
    id: 6,
    name: "Black Elegant Saree",
    price: 3200,
    category: "saree",
    images: [saree6_front, saree6_back, saree6_left, saree6_right],
  },

  // KURTA COLLECTION
  ...Array.from({ length: 6 }, (_, index) => {
    const number = index + 1;
    const folder = `Kurta${number}`;

    return {
      id: 100 + number,
      name: [
        "Pink Embroidered Kurta",
        "Blue Cotton Kurta",
        "Black Designer Kurta",
        "White Floral Kurta",
        "Green Ethnic Kurta",
        "Yellow Party Wear Kurta",
      ][index],
      price: [1500, 1200, 1800, 1400, 1600, 2000][index],
      category: "kurta",
      images: ["front", "back", "left", "right"]
        .map((view) => kurtaImages[
          `../assets/images/Kurtas/${folder}/${view}.jpg`
        ])
        .filter(Boolean),
    };
  }),

  // KURTA SET COLLECTION
  ...Array.from({ length: 6 }, (_, index) => {
    const number = index + 1;
    const folder = `kurtaset${number}`;

    return {
      id: 200 + number,
      name: [
        "Pink Embroidered Kurta Set",
        "Elegant Printed Kurta Set",
        "Traditional Cotton Kurta Set",
        "Designer Party Kurta Set",
        "Floral Anarkali Kurta Set",
        "Classic Ethnic Kurta Set",
      ][index],
      price: [1500, 1800, 1200, 2200, 2000, 1700][index],
      category: "kurtaset",
      images: ["front", "back", "left", "right"]
        .map((view) => kurtaSetImages[
          `../assets/images/KurtaSets/${folder}/${view}.jpg`
        ])
        .filter(Boolean),
    };
  }),

  // JEANS COLLECTION
  ...Array.from({ length: 6 }, (_, index) => {
    const number = index + 1;
    const folder = `jeans${number}`;

    return {
      id: 300 + number,
      name: [
        "Classic Blue Straight Fit Jeans",
        "Black Slim Fit Jeans",
        "Light Blue Wide Leg Jeans",
        "Dark Blue High Waist Jeans",
        "Casual Baggy Fit Jeans",
        "Trendy Flared Jeans",
      ][index],
      price: [1299, 1399, 1499, 1599, 1699, 1799][index],
      category: "jeans",
      images: ["front", "back", "left", "right"]
        .map((view) => jeansImages[
          `../assets/images/Jeans/${folder}/${view}.jpg`
        ])
        .filter(Boolean),
    };
  }),

  // LEHENGA COLLECTION
  ...createCollectionProducts({
    imageModules: lehengaImages,
    folder: "Lehengas",
    prefix: "lehenga",
    idStart: 401,
    category: "lehenga",
    names: [
      "Royal Embroidered Lehenga",
      "Traditional Bridal Lehenga",
      "Elegant Party Wear Lehenga",
      "Designer Floral Lehenga",
      "Classic Ethnic Lehenga",
      "Festive Silk Lehenga",
    ],
    priceStart: 3500,
  }),

  // T-SHIRT COLLECTION
  ...createCollectionProducts({
    imageModules: tshirtImages,
    folder: "Tshirts",
    prefix: "tshirt",
    idStart: 501,
    category: "tshirt",
    names: [
      "Classic White T-Shirt",
      "Casual Black T-Shirt",
      "Printed Graphic T-Shirt",
      "Oversized Casual T-Shirt",
      "Everyday Cotton T-Shirt",
      "Trendy Round Neck T-Shirt",
    ],
    priceStart: 499,
  }),

  // DRESS COLLECTION
  ...createCollectionProducts({
    imageModules: dressImages,
    folder: "Dresses",
    prefix: "dress",
    idStart: 601,
    category: "dress",
    names: [
      "Elegant Floral Dress",
      "Casual Summer Dress",
      "Party Wear Dress",
      "Classic Black Dress",
      "Printed Midi Dress",
      "Designer Evening Dress",
    ],
    priceStart: 1299,
  }),
];


function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p.id === Number(id));

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [id]);

  if (!product) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Product not found
      </h2>
    );
  }

  const selectedImage = product.images[selectedImageIndex];

  const imageLabels = ["Front", "Back", "Left", "Right"];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.3fr) minmax(280px, 0.7fr)",
        gap: "50px",
        padding: "40px 5%",
        alignItems: "start",
      }}
    >
      {/* LEFT - IMAGE GALLERY */}
      <div style={{ width: "100%", minWidth: 0 }}>

        {/* MAIN SELECTED IMAGE */}
        <div
          style={{
            width: "100%",
            height: "650px",
            background: "#f7f7f7",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {selectedImage && (
            <img
              src={selectedImage}
              alt={`${product.name} ${imageLabels[selectedImageIndex] || "view"}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                padding: "10px",
                boxSizing: "border-box",
              }}
            />
          )}
        </div>

        {/* CLICKABLE THUMBNAILS */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          {product.images.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              style={{
                width: "100px",
                height: "120px",
                padding: "4px",
                background: "white",
                border:
                  selectedImageIndex === index
                    ? "2px solid black"
                    : "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                overflow: "hidden",
              }}
              title={imageLabels[index] || `View ${index + 1}`}
            >
              <img
                src={img}
                alt={imageLabels[index] || `View ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </button>
          ))}
        </div>

        {/* VIEW LABELS */}
        <p style={{ color: "#666", marginTop: "10px" }}>
          Selected view: {imageLabels[selectedImageIndex] || `View ${selectedImageIndex + 1}`}
        </p>
      </div>

      {/* RIGHT - PRODUCT DETAILS */}
      <div style={{ paddingTop: "20px" }}>
        <h2 style={{ fontSize: "30px" }}>{product.name}</h2>

        <h3 style={{ fontSize: "25px", marginTop: "20px" }}>
          ₹ {product.price}
        </h3>

        <p style={{ color: "#666", marginTop: "15px" }}>
          Category: {product.category}
        </p>

        <p style={{ marginTop: "20px", color: "#555" }}>
          Select different product views using the images.
        </p>

        {/* ACTION BUTTONS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "35px",
          }}
        >
          <button
            onClick={() => navigate(`/customize/${product.id}`)}
            style={{
              padding: "15px",
              background: "black",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Customize with AI
          </button>

          <button
            onClick={() => addToCart(product)}
            style={{
              padding: "15px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Add to Cart
          </button>

          <button
            onClick={() => {
              addToCart(product);
              navigate("/checkout");
            }}
            style={{
              padding: "15px",
              background: "orange",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "5px",
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
 