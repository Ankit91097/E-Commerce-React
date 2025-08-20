import React, { useState } from "react";
import QuantityCounter from "./QuantityCounter";

const ProductInfo = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <div className="sticky top-4 flex flex-col gap-5 p-6 border rounded-2xl shadow-lg bg-white">
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800">{product.title}</h2>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>

      {/* Rating */}
      <div className="flex items-center gap-2 text-yellow-500 font-medium">
        ⭐ <span className="text-gray-700">{product.rating} / 5</span>
      </div>

      {/* Price */}
      <h3 className="text-3xl font-bold text-green-600 tracking-wide">
        ₹{product.price}
      </h3>

      {/* Size Selection */}
      <div>
        <h4 className="font-semibold text-gray-700">Select Size:</h4>
        <div className="flex gap-3 mt-2 flex-wrap">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 border rounded-lg font-medium transition-all duration-300
                ${
                  selectedSize === size
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div>
        <h4 className="font-semibold text-gray-700">Select Color:</h4>
        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="border p-3 rounded-lg w-full mt-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {product.colors.map((color) => (
            <option key={color}>{color}</option>
          ))}
        </select>
      </div>

      {/* Quantity */}
      <QuantityCounter />

      {/* Add to Cart */}
      <button className="mt-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transition-all duration-300">
        🛒 Add to Cart
      </button>
    </div>
  );
};

export default ProductInfo;
