// src/components/ProductCard.jsx
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product, openCustomizer }) {
  const { addToCart } = useContext(CartContext);
  const [selectedSize, setSelectedSize] = useState("");

  const handleAddToCart = () => {
    if (!selectedSize) return alert("Please select a size!");
    addToCart({ ...product, size: selectedSize });
    alert("Added to Cart!");
  };

  const handleBuyNow = () => {
    if (!selectedSize) return alert("Please select a size!");
    addToCart({ ...product, size: selectedSize });
    // redirect to checkout page
    window.location.href = "/checkout";
  };

  return (
    <div className="group border p-3 rounded-lg relative hover:shadow-lg transition">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover rounded-lg"
        />
        <div className="absolute bottom-2 left-2 bg-white text-black px-2 py-1 text-xs rounded">
          {product.rating} ★ | {product.reviews}k
        </div>
      </div>

      <h3 className="mt-2 font-semibold text-sm truncate">{product.name}</h3>
      <p className="text-gray-700 font-bold">₹{product.price}</p>

      {/* Hover options */}
      <div className="mt-2 opacity-0 group-hover:opacity-100 transition flex flex-col gap-2">
        <div>
          <span className="text-sm font-medium">Size:</span>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="ml-2 border rounded px-1"
          >
            <option value="">Select</option>
            {product.sizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button
            className="bg-pink-500 text-white px-3 py-1 rounded disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={!selectedSize}
          >
            Add to Cart
          </button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded disabled:opacity-50"
            onClick={handleBuyNow}
            disabled={!selectedSize}
          >
            Buy Now
          </button>
          <button
            className="bg-green-600 text-white px-3 py-1 rounded"
            onClick={() => openCustomizer(product)}
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;