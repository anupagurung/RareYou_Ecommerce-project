// src/api/auth.js
import axios from "axios";
import config from "../config"; 

// --- Register User ---
export async function registerUser(userData) {
  try {
    const response = await axios.post(`${config.apiUrl}/api/auth/register`, userData);
    return response.data; 
  } catch (error) {
    console.error("Error registering user:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
}

// --- Login User ---
export async function loginUser(credentials) {
  try {
    const response = await axios.post(`${config.apiUrl}/api/auth/login`, credentials);
    return response.data; 
  } catch (error) {
    console.error("Error logging in:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
}
