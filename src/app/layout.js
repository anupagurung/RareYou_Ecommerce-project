"use client"; // this layout needs client features for dark mode

import { useState, useEffect } from "react";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ReduxProviderWrapper from "../components/ReduxProviderWrapper"; 
import { AuthProvider } from "../context/AuthContext";
import { ReduxProvider } from "../redux/provider"; 

export default function RootLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false); // track client mount

  // Initialize theme on client only
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    const isDark = theme === "dark";
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setMounted(true);
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem("theme", newMode ? "dark" : "light");
      document.documentElement.classList.toggle("dark", newMode);
      return newMode;
    });
  };

  // Avoid hydration mismatch by rendering only after mount
  if (!mounted) {
    return (
      <html lang="en">
        <body className="min-h-screen bg-white dark:bg-gray-900 transition-colors" />
      </html>
    );
  }

  return (
    <html lang="en">
      <body className={`antialiased transition-colors min-h-screen ${darkMode ? "dark bg-gray-900 text-gray-100" : "bg-white text-gray-800"}`}>
        <ReduxProviderWrapper>
           <ReduxProvider>
          <AuthProvider>
          <Header toggleTheme={toggleTheme} darkMode={darkMode} />
          <main className="w-[90%] mx-auto pt-28 px-6">{children}</main>
          <Footer />
          </AuthProvider>
          </ReduxProvider>
        </ReduxProviderWrapper>
      </body>
    </html>
  );
}
