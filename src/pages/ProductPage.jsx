import React from "react";
import product, { similarProducts } from "../data/product";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";
import SimilarProducts from "../components/SimilarProducts";

const ProductPage = () => {
  return (
    <div className="p-6 bg-gray-200 min-h-screen">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>

      <SimilarProducts products={similarProducts} />
    </div>
  );
};

export default ProductPage;
