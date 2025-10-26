import axios from "axios";
import config from "../config";

const api = axios.create({
  baseURL: config.apiUrl,
});

export async function getUserOrders(token) {
  try {
    const response = await api.get("/api/orders/myorders", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  } catch (error) {
    console.error("Error fetching user orders:", error.response?.data || error.message);
    throw error;
  }
}

export async function updateOrderStatus(orderId, status, token) {
  try {
    const response = await api.put(`/api/orders/${orderId}/status`, { status }, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Error updating order status:", error.response?.data || error.message);
    throw error;
  }
}

export async function processPayment(orderId, token) {
  const updatedOrder = await updateOrderStatus(orderId, "Payment Confirmed", token);
  return updatedOrder;
}

export async function selectCashOnDelivery(orderId, token) {
  const updatedOrder = await updateOrderStatus(orderId, "Confirmed - COD", token);
  return updatedOrder;
}

export async function deleteOrder(orderId, token) {
  try {
    const response = await api.delete(`/api/orders/${orderId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting order:", error.response?.data || error.message);
    throw error;
  }
}
