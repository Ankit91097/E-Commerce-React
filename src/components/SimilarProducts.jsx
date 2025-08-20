import React from "react";
import { FaHeart } from "react-icons/fa";

const SimilarProducts = ({ products }) => {
  return (
    <div className="mt-12">
      {/* Heading */}
      <h3 className="text-2xl font-bold mb-6 text-gray-800">Similar Products</h3>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-lg bg-white overflow-hidden hover:shadow-lg transition-all duration-300 p-3"
          >
            {/* Wishlist Icon */}
            <button className="absolute top-3 right-3 text-gray-400 hover:text-red-500">
              <FaHeart />
            </button>

            {/* Image */}
            <div className="flex items-center justify-center h-44 mb-2">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Brand */}
            <h4 className="font-bold text-gray-800 text-sm">{item.brand}</h4>

            {/* Title */}
            <p className="text-gray-600 text-sm line-clamp-2">{item.title}</p>

            {/* Price Section */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-semibold text-gray-800">
                ₹{item.price}
              </span>
              <span className="text-sm text-gray-500 line-through">
                ₹{item.originalPrice}
              </span>
              <span className="text-sm text-green-600 font-medium">
                {item.discount}% off
              </span>
            </div>

            {/* Assured Badge */}
            {item.assured && (
              <img
                src="https://lh3.googleusercontent.com/QbhWdX2FWUBCBbnQe0IRFL26MJqthFxrZ619DMwtt4uJ5xANrUSTExGmDrQAqu8kzKhbig=s170"
                alt="Assured"
                className="h-4 ml-1 inline-block"
              />
            )}

            {/* Sponsored Tag */}
            {item.sponsored && (
              <p className="text-xs text-gray-400 mt-1">Sponsored</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarProducts;
