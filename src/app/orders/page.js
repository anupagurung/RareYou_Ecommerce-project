"use client";

import React, { useState, useEffect } from "react";
// Corrected import: Changed getMyOrders to fetchOrders
import { fetchOrders, deleteOrder, updateOrderStatus } from "@/api/orders";
import OrderCard from "./_components/OrderCard";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("Pending"); // Default tab
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await fetchOrders(); // Fetch orders
        setOrders(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []); // Empty dependency array means this runs once on mount

  const handleDelete = async (orderId) => {
    if (!confirm("Are you sure you want to delete this order?")) return;
    try {
      await deleteOrder(orderId);
      setOrders((prev) => prev.filter((o) => o._id !== orderId)); // Remove from state
      alert("Order deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdate = async (orderId, newStatus) => {
    try {
      const res = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) =>
          o._id === orderId ? { ...o, orderStatus: res.data.orderStatus } : o
        )
      );
      alert("Order status updated!");
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredOrders = orders.filter((order) => order.orderStatus === activeTab);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Orders</h1>

      {/* Tab Navigation */}
      <div className="flex justify-center gap-8 border-b mb-4">
        {["Pending", "Processing", "Shipped", "Delivered"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-lg font-semibold border-b-4 transition-all duration-300 ${
              activeTab === tab
                ? "border-pink-500 text-pink-600"
                : "border-transparent text-gray-500"
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Display Filtered Orders or No Orders Message */}
      {filteredOrders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}