"use client";

import React from "react";
import { FaStar, FaRegStar, FaArrowLeft } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function ProductDetails({ product }) {
  const router = useRouter();

  if (!product) {
    return <p className="text-center text-red-500 mt-10">Product details not available.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Column: Image + Sticky Back Button */}
        <div className="relative">
          {/* Sticky Back Button */}
          <button
            onClick={() => router.back()}
            className="fixed top-6 left-6 md:static flex items-center gap-2 bg-pink-500 text-white hover:bg-pink-600 px-4 py-2 rounded-lg shadow-lg z-50 transition-all text-lg font-semibold"
          >
            <FaArrowLeft /> Back
          </button>

          {/* Product Image */}
          <div className="flex justify-center mt-16 md:mt-0">
            <img
              src={product.imageUrl || "/placeholder.png"}
              alt={product.name || "Product image"}
              className="w-[400px] h-[400px] object-cover rounded-2xl shadow-md"
            />
          </div>
        </div>

        {/* Right Column: Product Info */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-3">
            {product.name || "Unnamed Product"}
          </h1>
          <p className="text-sm text-pink-500 uppercase tracking-wide mb-2">
            {product.category || "Uncategorized"}
          </p>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center mb-3">
              {Array.from({ length: 5 }).map((_, i) =>
                i < Math.round(product.rating) ? (
                  <FaStar key={i} className="text-yellow-500" />
                ) : (
                  <FaRegStar key={i} className="text-gray-300" />
                )
              )}
              <span className="ml-2 text-gray-600 text-sm">{product.rating.toFixed(1)}</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-pink-600">
              ${product.price?.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-lg">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {product.onSale && product.salePercentage && (
              <span className="bg-pink-100 text-pink-600 px-2 py-1 text-xs rounded-lg">
                -{product.salePercentage}% Off
              </span>
            )}
          </div>

          {/* Stock */}
          {product.stock !== undefined && (
            <p
              className={`mb-4 font-medium ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>
          )}

          {/* Description */}
          <p className="text-gray-700 leading-relaxed mb-6">
            {product.description || "No description available for this product."}
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg transition-all">
              Add to Cart
            </button>
            <button className="border border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white px-5 py-2 rounded-lg transition-all">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
