// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
// Import your reducers here. For example, if you have a cartSlice:
import cartReducer from './cart/cartSlice'; // Adjust path if your cartSlice is elsewhere

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // Add other reducers here if you have them, e.g.:
    // products: productsReducer,
    // auth: authReducer,
  },
  // You can add middleware, devTools, etc. here if needed
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
  // devTools: process.env.NODE_ENV !== 'production',
});