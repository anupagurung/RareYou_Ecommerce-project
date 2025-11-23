import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    pidx: { type: String, required: true, unique: true },
    transactionId: { type: String },
    amount: { type: Number, required: true }, 
    dataFromVerification: { type: Object },
    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    paymentGateway: { type: String, default: "khalti" },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);