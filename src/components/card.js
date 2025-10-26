"use client";

import React from "react";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cart/cartSlice"; // make sure path is correct

const Card = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    // Optionally, you can show a toast notification here
  };

  return (
    <div className="border rounded-xl shadow-sm hover:shadow-lg transition-all p-4 relative transform hover:scale-[1.02] cursor-pointer bg-white dark:bg-gray-800">
      {/* Sale Labels */}
      {product.onSale && (
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-md">
          -{product.salePercentage || 10}%
        </div>
      )}
      {product.originalPrice && (
        <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs px-2 py-1 rounded-md">
          Was ${product.originalPrice}
        </div>
      )}

      {/* Product Image */}
      <Link href={`/products/${product._id}`}>
        <img
          src={product.imageUrl || "/placeholder.png"}
          alt={product.name || "Product"}
          className="w-full h-48 object-cover rounded-lg mb-3 hover:opacity-80 transition-all"
        />
      </Link>

      {/* Product Name + Category */}
      <Link href={`/products/${product._id}`}>
        <h3 className="text-lg font-semibold text-center hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
          {product.name || "Unnamed Product"}
        </h3>
      </Link>
      {product.category && (
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">
          {product.category}
        </p>
      )}

      {/* Rating */}
      {product.rating && (
        <div className="flex justify-center text-yellow-400 mb-2">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <FaStar
                key={i}
                className={`${i < Math.floor(product.rating) ? "" : "text-gray-300 dark:text-gray-600"}`}
              />
            ))}
        </div>
      )}

      {/* Price */}
      <p className="text-center text-lg font-bold mb-3 text-gray-800 dark:text-gray-200">
        ${product.price ? product.price.toFixed(2) : "N/A"}
      </p>

      {/* Buttons */}
      <div className="flex justify-center gap-2">
        <button
          onClick={handleAddToCart}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-600 dark:bg-pink-600 dark:hover:bg-pink-700 transition-all"
        >
          <FaShoppingCart /> Add to Cart
        </button>
        <button className="bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-200 px-3 py-2 rounded-lg hover:text-red-500 transition-all">
          <FaHeart />
        </button>
      </div>
    </div>
  );
};

export default Card;
