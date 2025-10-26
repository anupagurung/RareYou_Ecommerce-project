"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  clearCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/cart/cartSlice";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // ✅ Load any previous orders from localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // ✅ Combine new orders with existing ones
    const updatedOrders = [...existingOrders, ...cartItems];

    // ✅ Save back to localStorage
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    // ✅ THEN clear the cart and navigate
    dispatch(clearCart());
    router.push("/products/order");
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center text-gray-600 mt-20 text-lg">
        Your cart is empty.
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-6">Your Cart Items</h1>

      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Product Name</th>
            <th className="p-4 text-left">Brand</th>
            <th className="p-4 text-left">Category</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-center">Quantity</th>
            <th className="p-4 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {cartItems.map((item, index) => (
            <tr key={index} className="border-t hover:bg-gray-50">
              <td className="p-4 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-md object-cover"
                />
                {item.name}
              </td>
              <td className="p-4">{item.brand}</td>
              <td className="p-4">{item.category}</td>
              <td className="p-4">Rs. {item.price}</td>
              <td className="p-4 text-center flex items-center justify-center gap-2">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="px-2 py-1 bg-gray-200 rounded"
                >
                  +
                </button>
              </td>
              <td className="p-4 text-center">
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => dispatch(clearCart())}
          className="bg-red-500 text-white px-5 py-2 rounded-md hover:bg-red-600"
        >
          Clear Cart
        </button>

        <button
          onClick={handleCheckout}
          className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700"
        >
          Checkout | Rs. {totalPrice}
        </button>
      </div>
    </div>
  );
};

export default CartPage;
