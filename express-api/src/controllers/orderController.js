// --- START OF FILE orderController.js ---

import * as orderService from "../services/orderService.js";
import { reduceStock } from "../services/productService.js"; 
import Order from "../models/order.js"; 

export const createOrderController = async (req, res) => {
  try {
    const orderData = { ...req.body };
    const order = await orderService.createOrder(req.user._id, orderData);

    if (orderData.orderItems && orderData.orderItems.length > 0) {
      await reduceStock(orderData.orderItems);
    }

    res.status(201).json({ 
      success: true, 
      message: "Order created successfully", 
      data: order 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET USER ORDERS
export const getUserOrdersController = async (req, res) => {
  try {
    const orders = await orderService.getUserOrders(req.user._id);
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL ORDERS (ADMIN)
export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE ORDER STATUS (FIXED)
export const updateOrderStatusController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, orderStatus } = req.body; 
    const newStatus = status || orderStatus;
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus: newStatus },
      { new: true } 
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ 
      success: true, 
      message: "Order status updated", 
      data: updatedOrder 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteOrderController = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await orderService.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized to delete this order" });
    }
    const deletedOrder = await orderService.deleteOrder(orderId);
    res.status(200).json({
      success: true,
      message: "Order deleted successfully",
      data: deletedOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};