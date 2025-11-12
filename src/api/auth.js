// src/api/auth.js
import axios from "axios";
import config from "../config";

import { store } from '../redux/store'; 
import {
  loginSuccess,
  loginFailure,
  logout, 
  setLoading,
  registerSuccess,
  registerFailure,
} from '../redux/authSlice'; 

// --- Register User ---
export async function registerUser(userData) {
  try {
    store.dispatch(setLoading(true));
    const response = await axios.post(`${config.apiUrl}/api/auth/register`, userData);
    
    store.dispatch(setLoading(false));
    store.dispatch(registerSuccess());


    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error registering user:", errorMessage);
    
    store.dispatch(setLoading(false));
    store.dispatch(registerFailure(errorMessage));

    throw errorMessage;
  }
}

// --- Login User ---
export async function loginUser(credentials) {
  try {
    store.dispatch(setLoading(true));
    const response = await axios.post(`${config.apiUrl}/api/auth/login`, credentials);

    if (response.data.success && response.data.data) {
      store.dispatch(loginSuccess(response.data.data)); // payload: { user, token }
    }

    store.dispatch(setLoading(false));
    return response.data;
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.error("Error logging in:", errorMessage);

    store.dispatch(loginFailure(errorMessage));
    store.dispatch(setLoading(false));

    throw errorMessage;
  }
}

