import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function MyCustomizations() {
  const [customizations, setCustomizations] = useState([]);
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

const handleAddToCart = (design) => {
  if (design.productPrice == null) {
    alert("Please open and save this customization again to update its product price.");
    return;
  }

  const cartItem = {
    id: `custom-${design.storageKey}`,
    name: design.productName,
    price: design.productPrice,
    image: design.generatedImage || design.productImage,
    isCustomized: true,
    customization: design,
  };

  addToCart(cartItem);
  alert("Customized design added to cart!");
};

const handleBuyNow = (design) => {
  if (design.productPrice == null) {
    alert("Please open and save this customization again to update its product price.");
    return;
  }

  const cartItem = {
    id: `custom-${design.storageKey}`,
    name: design.productName,
    price: design.productPrice,
    image: design.generatedImage || design.productImage,
    isCustomized: true,
    customization: design,
  };

  addToCart(cartItem);
  navigate("/checkout");
};

  useEffect(() => {
    loadCustomizations();
  }, []);

  const loadCustomizations = () => {
    const savedDesigns = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (key && key.startsWith("customization-")) {
        try {
          const design = JSON.parse(localStorage.getItem(key));

          if (design) {
            savedDesigns.push({ ...design, storageKey: key });
          }
        } catch (error) {
          console.error("Unable to read saved design:", error);
        }
      }
    }

    savedDesigns.sort(
      (a, b) => new Date(b.savedAt) - new Date(a.savedAt)
    );

    setCustomizations(savedDesigns);
  };

  const deleteCustomization = (storageKey) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customization?"
    );

    if (!confirmDelete) return;

    localStorage.removeItem(storageKey);
    loadCustomizations();
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#fffafc",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#be185d" }}>
        My Customizations
      </h1>

      <p style={{ textAlign: "center", color: "#666" }}>
        View and manage your saved fashion designs.
      </p>

      {customizations.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "70px" }}>
          <h2>No saved customizations yet</h2>
          <p>Start customizing your favourite products!</p>

          <button
            onClick={() => navigate("/saree")}
            style={{
              padding: "12px 25px",
              background: "#db2777",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Explore Products
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
            marginTop: "35px",
          }}
        >
          {customizations.map((design) => (
            <div
              key={design.storageKey}
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "15px",
                boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              }}
            >
              <div
                style={{
                  height: "280px",
                  background: design.backdropColor || "#f5f0eb",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                {design.generatedImage ? (
                  <img
                    src={design.generatedImage}
                    alt={design.productName}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                ) : (
                  <div style={{ textAlign: "center", padding: "15px" }}>
                    <span style={{ fontSize: "55px" }}>👗</span>
                    <p>Design saved</p>
                  </div>
                )}
              </div>

              <h3>{design.productName}</h3>

              <p>
                Category: {design.category || "Fashion"}
              </p>

              {design.aiSettings && (
                <div style={{ fontSize: "14px", color: "#555" }}>
                  <p>Colour: {design.aiSettings.color}</p>
                  <p>Fabric: {design.aiSettings.fabric}</p>
                  <p>Work: {design.aiSettings.work}</p>
                  <p>Region: {design.aiSettings.region}</p>
                </div>
              )}

              <p style={{ fontSize: "12px", color: "#888" }}>
                Saved:{" "}
                {design.savedAt
                  ? new Date(design.savedAt).toLocaleString()
                  : "Date unavailable"}
              </p>

              <button
                onClick={() =>
                  deleteCustomization(design.storageKey)
                }
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>

              <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
  <button
    onClick={() => handleAddToCart(design)}
    style={{
      flex: 1,
      padding: "10px",
      background: "#db2777",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Add to Cart
  </button>

  <button
    onClick={() => handleBuyNow(design)}
    style={{
      flex: 1,
      padding: "10px",
      background: "#111827",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    Buy Now
  </button>
</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCustomizations;
