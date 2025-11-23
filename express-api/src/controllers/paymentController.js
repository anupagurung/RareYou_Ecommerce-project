import Payment from "../models/payment.js";
import Order from "../models/order.js";
import { initializeKhaltiPayment, verifyKhaltiPayment } from "../services/khaltiService.js";

// 1. Initialize Payment
export const initializePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (order.isPaid) {
      return res.status(400).json({ success: false, message: "Order already paid" });
    }

    // Define URLs
    const backendUrl = process.env.BACKEND_URL;
    const frontendUrl = process.env.FRONTEND_URL;

    // Initialize Khalti
    const paymentInitiate = await initializeKhaltiPayment({
      return_url: `${backendUrl}/api/payment/callback`,
      website_url: frontendUrl,
      amount: Math.round(order.totalPrice * 100), 
      purchase_order_id: order._id,
      purchase_order_name: `Order-${order._id}`,
      customer_info: {
        name: req.user.firstName || "User",
        email: req.user.email,
        phone: "9800000000",
      },
    });
    const payment = await Payment.create({
      order: order._id,
      pidx: paymentInitiate.pidx,
      amount: order.totalPrice,
      status: "pending",
      transactionId: `TMP-${paymentInitiate.pidx}`, 
    });

    res.status(200).json({
      success: true,
      message: "Payment initialized",
      payment_url: paymentInitiate.payment_url,
      pidx: paymentInitiate.pidx,
    });
  } catch (error) {
    console.error("Init Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Verify Payment (Callback from Khalti)
export const verifyPayment = async (req, res) => {
  try {
    const { pidx, status, transaction_id } = req.query;

    if (!pidx) {
      return res.status(400).json({ message: "Missing pidx" });
    }

    // Verify with Khalti API
    const verification = await verifyKhaltiPayment(pidx);

    // Find local payment
    const payment = await Payment.findOne({ pidx });
    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    const frontendUrl = process.env.FRONTEND_URL;

    if (verification.status === "Completed") {
      // Update Payment
      payment.status = "completed";
      payment.transactionId = transaction_id || verification.transaction_id;
      payment.dataFromVerification = verification;
      await payment.save();

      // Update Order
      const order = await Order.findById(payment.order);
      if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.orderStatus = "Processing";
        
        if (!order.payments.includes(payment._id)) {
            order.payments.push(payment._id);
        }
        await order.save();
      }

      // Redirect to Success Page
      return res.redirect(`${frontendUrl}/payment/success?orderId=${order._id}`);

    } else {
      // Handle Failure
      payment.status = "failed";
      await payment.save();
      return res.redirect(`${frontendUrl}/payment/failed?message=Payment was not completed`);
    }

  } catch (error) {
    console.error("Verify Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};