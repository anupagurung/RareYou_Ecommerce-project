// redux/provider.js
"use client";

import { Provider } from "react-redux";
import { store } from "./store"; // Adjust path if your store.js is elsewhere

export function ReduxProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}