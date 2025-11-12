// src/redux/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Function to safely load state from localStorage
const loadState = () => {
  try {
    // Check if window is defined (client-side) before accessing localStorage
    if (typeof window !== 'undefined') {
      const serializedState = localStorage.getItem('authState');
      if (serializedState === null) {
        return undefined;
      }
      return JSON.parse(serializedState);
    }
    // Return undefined if on the server (localStorage not available)
    return undefined;
  } catch (error) {
    console.error("Error loading auth state from localStorage:", error);
    return undefined;
  }
};

// Function to safely save state to localStorage
const saveState = (state) => {
  try {
    // Check if window is defined (client-side) before accessing localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('authState', JSON.stringify(state));
    }
  } catch (error) {
    console.error("Error saving auth state to localStorage:", error);
  }
};

// Function to safely remove state from localStorage
const removeState = () => {
  try {
    // Check if window is defined (client-side) before accessing localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authState');
    }
  } catch (error) {
    console.error("Error removing auth state from localStorage:", error);
  }
};


const initialState = loadState() || {
  token: null,
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      // Use the helper function to save state
      saveState(state);
    },
    loginFailure: (state, action) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = action.payload;
      // Use the helper function to remove state
      removeState();
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      // Use the helper function to remove state
      removeState();
    },
    registerSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  loginSuccess,
  loginFailure,
  logout,
  registerSuccess,
  registerFailure,
  setLoading,
} = authSlice.actions;

export default authSlice.reducer;