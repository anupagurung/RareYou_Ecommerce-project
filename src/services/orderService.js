// src/services/orderService.js
import axios from "axios";
import config from "../config";

export const getUserOrders = async (token) => {
  const response = await axios.get(`${config.apiUrl}/api/orders/myorders`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
};

export const updateOrderStatus = async (orderId, status, token) => {
  const response = await axios.put(
    `${config.apiUrl}/api/orders/${orderId}/status`,
    { orderStatus: status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
};

export const deleteOrder = async (orderId, token) => {
  const response = await axios.delete(`${config.apiUrl}/api/orders/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
