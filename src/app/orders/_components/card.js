// src/app/orders/_components/card.js
"use client";

import React from "react";

export default function OrderCard({ order, onPayment, onCashOnDelivery, onDelete }) {
  const { _id, orderStatus, orderItems, totalPrice, paymentMethod, shippingAddress } = order;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-200 text-yellow-800";
      case "processing":
      case "paid":
      case "confirmed - cod":
        return "bg-blue-200 text-blue-800";
      case "shipped":
        return "bg-purple-200 text-purple-800";
      case "delivered":
        return "bg-green-200 text-green-800";
      case "cancelled":
        return "bg-red-200 text-red-800";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <div className="flex justify-between items-center mb-4 border-b pb-4">
        <h2 className="text-lg font-semibold">Order ID: {_id}</h2>
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(orderStatus)}`}>
          {orderStatus?.toUpperCase() || "UNKNOWN"}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {orderItems?.length ? (
          orderItems.map((item) => (
            <div key={item._id} className="flex items-center space-x-4 border p-3 rounded-lg">
              <img
                src={item.imageUrl || "/images/placeholder.jpg"}
                alt={item.name || "Product"}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600">
                  Rs. {item.price} × {item.quantity}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No items found in this order.</p>
        )}
      </div>

      <div className="text-sm text-gray-600 mb-3">
        <p><strong>Payment:</strong> {paymentMethod}</p>
        <p>
          <strong>Shipping:</strong> {shippingAddress?.street}, {shippingAddress?.city}, {shippingAddress?.country}
        </p>
      </div>

      <div className="flex justify-between items-center border-t pt-4">
        <h3 className="font-bold text-lg">Total: Rs. {totalPrice?.toFixed(2)}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onCashOnDelivery(_id)}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Cash on Delivery
          </button>
          <button
            onClick={() => onPayment(order)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            Payment
          </button>
          <button
            onClick={() => onDelete(_id)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
