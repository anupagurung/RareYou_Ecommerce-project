"use client";

import React from "react";
import KhaltiCheckout from "khalti-checkout-web";
import { deleteOrder, updateOrderStatus } from "@/api/orders";

export default function OrderCard({ order, onDelete, onUpdate }) {
  // Token is retrieved directly in API functions, no need to pass it here from localStorage
  // const token = localStorage.getItem("token"); // This line can be removed if not used elsewhere in the component

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    // The deleteOrder function now gets the token internally
    try {
      const result = await deleteOrder(order._id);
      alert(result.message);
      if (result.success) onDelete(order._id);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleCOD = async () => {
    try {
      // The updateOrderStatus function now gets the token internally
      const result = await updateOrderStatus(order._id, "Delivered"); // Assuming COD means delivered
      alert(result.message);
      if (result.success) onUpdate(order._id, result.data.orderStatus); // Use updated status from backend
    } catch (error) {
      alert(error.message);
    }
  };

  const handlePayment = async () => {
    const config = {
      publicKey: "YOUR_KHALTI_PUBLIC_KEY", // Make sure this is replaced with your actual Khalti public key
      productIdentity: order._id,
      productName: "Order Payment",
      productUrl: window.location.href,
      paymentPreference: ["KHALTI"],
      eventHandler: {
        onSuccess(payload) {
          updateOrderStatus(order._id, "Paid").then((res) => { // Token handled internally
            alert(res.message);
            if (res.success) onUpdate(order._id, res.data.orderStatus); // Use updated status from backend
          }).catch(err => {
            console.error("Error updating status after Khalti success:", err);
            alert("Payment successful but status update failed. Please contact support.");
          });
        },
        onError(error) {
          console.error(error);
          alert("Payment failed. Please try again.");
        },
        onClose() {
          console.log("Payment widget closed.");
        },
      },
    };

    const checkout = new KhaltiCheckout(config);
    checkout.show({ amount: order.totalPrice * 100 }); // Khalti amount is in paisa
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-5 border flex flex-col gap-4 hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <p className="text-sm font-medium text-gray-700">
          <strong>Order Number:</strong> #{order._id}
        </p>
        <span
          className={`px-3 py-1 rounded text-sm font-semibold ${
            order.orderStatus === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : order.orderStatus === "Processing"
              ? "bg-blue-100 text-blue-700"
              : order.orderStatus === "Shipped"
              ? "bg-purple-100 text-purple-700"
              : order.orderStatus === "Delivered" || order.orderStatus === "Paid"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {order.orderStatus}
        </span>
      </div>

      <div className="flex flex-wrap gap-4">
        {order.orderItems?.map((item, index) => (
          <div
            key={index}
            className="flex items-center border rounded-lg p-3 gap-4 w-full md:w-[48%]"
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-gray-600 text-sm">
                Rs. {item.price} x {item.quantity}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-3">
        <p className="text-lg font-semibold text-gray-800">
          Total: Rs. {order.totalPrice}
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleCOD}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Cash on Delivery
          </button>
          <button
            onClick={handlePayment}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            Payment
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}