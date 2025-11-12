import axios from "axios";
import config from "../config";

const api = axios.create({
  baseURL: config.apiUrl, 
});

//  Fetch all products
export async function getProducts() {
  try {
    console.log("Fetching from:", `${config.apiUrl}/api/products`);
    const response = await api.get("/api/products");
    console.log("Products fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error.response?.data || error.message);
    throw error;
  }
}

// Add new product
export const addProduct = async (productData, token) => { // <--- Added 'token' parameter
  try {
    console.log("🧾 Sending new product:", productData);
    console.log("Product data being sent:", productData);

    const headers = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    // REMOVE Content-Type when sending FormData; Axios handles it
    const response = await api.post("/api/products", productData, {
      headers: headers, // Pass the headers object here
    });
    console.log("Product added:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "Failed to add product:",
      error.response ? error.response.data : error.message
    );
    throw error;
  }
};
//Fetch single product by ID
export async function getProductById(id) {
  try {
    const response = await api.get(`/api/products/${id}`);
    console.log("Single product fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching product:", error.response?.data || error.message);
    throw error;
  }
}

//Update product by ID
export async function updateProduct(id, data) {
  try {
    const response = await api.put(`/api/products/${id}`, data, {
      headers: { "Content-Type": "application/json" },
    });
    console.log("Product updated:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating product:", error.response?.data || error.message);
    throw error;
  }
}