"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  decreaseQuantity,
  addToCart,
  clearCart,
} from "@/redux/cart/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, totalPrice } = useSelector((state) => state.cart);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-gray-700">🛒 Your cart is empty!</h2>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">
        Shopping Cart
      </h2>

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex flex-col sm:flex-row justify-between items-center border-b py-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500">Rs {item.price}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-3 sm:mt-0">
              <button
                onClick={() => dispatch(decreaseQuantity(item._id))}
                className="bg-gray-200 text-gray-700 rounded-lg px-3 py-1"
              >
                -
              </button>
              <span className="font-semibold">{item.quantity}</span>
              <button
                onClick={() => dispatch(addToCart(item))}
                className="bg-gray-200 text-gray-700 rounded-lg px-3 py-1"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(item._id))}
                className="ml-3 text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-between items-center mt-6">
          <h3 className="text-lg font-semibold text-gray-800">
            Total: $ {totalPrice.toFixed(2)}
          </h3>
          <button
            onClick={() => dispatch(clearCart())}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
