// express-api/src/app.js

import dotenv from "dotenv";
import path from 'path'; 

const envPath = path.resolve(process.cwd(), '.env');
console.log("Attempting to load .env from:", envPath); 
dotenv.config({ path: envPath });

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from './routes/paymentRoutes.js';
import logger from "./middleware/logger.js";

import { initializeConfig } from "./config/config.js";
const config = initializeConfig();

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));


app.use(cors());
app.use(logger);

mongoose
  .connect(config.mongoURI) 
  .then(() => console.log("MongoDB connected successfully."))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use('/api/payment', paymentRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Rare You E-commerce API!");
});

const PORT = config.port || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));