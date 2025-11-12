// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from './cart/cartSlice';
import authReducer from './authSlice'; 

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer, 
  },
});