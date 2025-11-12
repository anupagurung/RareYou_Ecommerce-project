import axios from "axios";
import config from "../config";
const api = axios.create({
  baseURL: config.apiUrl,
});

// Helper to get token from localStorage
const getToken = () => localStorage.getItem("token");

// ---------------- FETCH ORDERS ----------------
export async function fetchOrders() {
  const token = getToken();
  if (!token) throw new Error("No authentication token found. Please login.");

  try {
    // Now, you just specify the endpoint relative to the baseURL
    const res = await api.get("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data.success ? res.data.data : [];
  } catch (err) {
    console.error("Error fetching orders:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || err.message);
  }
}

// ---------------- DELETE ORDER ----------------
export async function deleteOrder(orderId) {
  const token = getToken();
  if (!token) throw new Error("No authentication token found. Please login.");

  try {
    const res = await api.delete(`/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Error deleting order:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || err.message);
  }
}

// ---------------- UPDATE ORDER STATUS ----------------
export async function updateOrderStatus(orderId, status) {
  const token = getToken();
  if (!token) throw new Error("No authentication token found. Please login.");

  try {
    const res = await api.put(
      `/orders/${orderId}/status`,
      { orderStatus: status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    console.error("Error updating order status:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || err.message);
  }
}