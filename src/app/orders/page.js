"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import KhaltiCheckout from "khalti-checkout-web";
import { useAuth } from "../../context/AuthContext";
import OrderCard from "./_components/card"; // Your OrderCard component
import { getUserOrders, updateOrderStatus, deleteOrder } from "../../services/orderService";

export default function OrdersPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [deleteModal, setDeleteModal] = useState({ open: false, orderId: null });
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch user's orders
  const fetchOrders = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const data = await getUserOrders(token);
      setOrders(data);
      setFilteredOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  }, [token, router]);

  useEffect(() => {
    if (token) fetchOrders();
  }, [token, fetchOrders]);

  // 🔹 Filter by order status
  const handleFilterChange = (status) => {
    setSelectedStatus(status);
    if (status === "ALL") setFilteredOrders(orders);
    else
      setFilteredOrders(
        orders.filter(
          (order) => order.orderStatus?.toLowerCase() === status.toLowerCase()
        )
      );
  };

  // 🔹 Delete order
  const handleDeleteOrder = async () => {
    if (!token || !deleteModal.orderId) return;
    try {
      await deleteOrder(deleteModal.orderId, token);
      setDeleteModal({ open: false, orderId: null });
      fetchOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  // 🔹 Cash on Delivery
  const handleCashOnDelivery = async (orderId) => {
    if (!token) return;
    try {
      await updateOrderStatus(orderId, "Processing", token);
      alert("Order confirmed for Cash on Delivery!");
      fetchOrders();
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  // 🔹 Khalti Payment
  const handleKhaltiPayment = (order) => {
    if (!token) {
      alert("Please login to make payment");
      router.push("/login");
      return;
    }

    const khaltiConfig = {
      publicKey: "test_public_key_dc74c7dc787a4b8e9fbbf0a3c3b88e2f",
      productIdentity: order._id,
      productName: "Order Payment",
      productUrl: window.location.href,
      eventHandler: {
        async onSuccess(payload) {
          try {
            await updateOrderStatus(order._id, "Paid", token);
            alert("Payment successful via Khalti!");
            fetchOrders();
          } catch (error) {
            console.error("Error updating payment:", error);
          }
        },
        onError(error) {
          console.log("Khalti Error:", error);
        },
        onClose() {
          console.log("Khalti widget closed");
        },
      },
      paymentPreference: ["KHALTI", "EBANKING", "MOBILE_BANKING", "CONNECT_IPS", "SCT"],
    };

    const checkout = new KhaltiCheckout(khaltiConfig);
    checkout.show({ amount: order.totalPrice * 100 });
  };

  if (!token) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-700 text-lg">
          You need to <span className="font-semibold">login</span> to view your orders.
        </p>
        <button
          onClick={() => router.push("/login")}
          className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (loading) return <p className="text-center mt-20 text-gray-500">Loading orders...</p>;

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">My Orders</h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["ALL", "PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"].map(
          (status) => (
            <button
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`px-4 py-2 rounded-lg border transition ${
                selectedStatus === status
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          No order items found under "{selectedStatus}" status.
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onPayment={handleKhaltiPayment}
              onCashOnDelivery={handleCashOnDelivery}
              onDelete={(id) => setDeleteModal({ open: true, orderId: id })}
            />
          ))}
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-96">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">Confirm Delete</h2>
            <p className="text-gray-600 mb-5">
              Are you sure you want to delete this order? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModal({ open: false, orderId: null })}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteOrder}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
