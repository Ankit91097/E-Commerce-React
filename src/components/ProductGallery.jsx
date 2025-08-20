import React, { useState } from "react";

const ProductGallery = ({ images }) => {
  const [selectedImg, setSelectedImg] = useState(images[0]);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt="product"
            onClick={() => setSelectedImg(img)}
            className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition-all duration-300 
              hover:scale-105 hover:shadow-md
              ${
                selectedImg === img
                  ? "border-blue-500 shadow-lg"
                  : "border-gray-300"
              }`}
          />
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 flex items-center justify-center">
        <img
          src={selectedImg}
          alt="selected"
          className="w-full h-[500px] md:h-[600px] object-contain rounded-2xl border shadow-lg bg-white p-4"
        />
      </div>
    </div>
  );
};

export default ProductGallery;
