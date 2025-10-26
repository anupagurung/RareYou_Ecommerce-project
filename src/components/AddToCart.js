"use client";

import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cart/cartSlice";
import { FaShoppingCart } from "react-icons/fa";
import { useRouter } from "next/navigation";

const AddToCart = ({ product }) => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleAdd = () => {
    dispatch(addToCart(product));
    router.push("/cart"); // redirect to cart page
  };

  return (
    <button
      onClick={handleAdd}
      className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:opacity-90 shadow-md transition-all"
    >
      <FaShoppingCart className="text-lg" />
      Add to Cart
    </button>
  );
};

export default AddToCart;
