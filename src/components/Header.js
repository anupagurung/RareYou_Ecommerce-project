"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CartIcon from "@/components/CartIcon";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaBoxOpen,
  FaBlog,
  FaEnvelope,
  FaInfoCircle,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import { motion, AnimatePresence } from "framer-motion";

const Header = ({ toggleTheme, darkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  // Mount effect (to avoid hydration mismatch)
  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/login");
  };

  const navItems = [
    { name: "Home", icon: <FaHome />, href: "/" },
    { name: "About Us", icon: <FaInfoCircle />, href: "/about" },
    { name: "Products", icon: <FaBoxOpen />, href: "/products" },
    { name: "Blogs", icon: <FaBlog />, href: "/blogs" },
    { name: "Contact", icon: <FaEnvelope />, href: "/contact" },
  ];

  if (!mounted) return null;

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 backdrop-blur-xl shadow-md border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="w-[90%] mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition"
        >
          Rare<span className="text-gray-800 dark:text-gray-100">You</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-pink-50 dark:hover:bg-gray-800 hover:text-pink-600 dark:hover:text-pink-400 transition-all border border-transparent hover:border-pink-100 dark:hover:border-gray-700"
            >
              <span className="text-pink-500 text-lg">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-xl hover:text-pink-600 dark:hover:text-pink-400 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          {/* Cart Icon */}
          <CartIcon />

          {/* Login / Logout */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-pink-700 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-pink-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-pink-700 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-2xl hover:text-pink-600 dark:hover:text-pink-400 transition"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-md border-t border-gray-200 dark:border-gray-700 px-6 py-4 rounded-b-2xl"
          >
            <div className="flex flex-col gap-4 font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-pink-50 dark:hover:bg-gray-800 hover:text-pink-600 dark:hover:text-pink-400 transition-all border border-transparent hover:border-pink-100 dark:hover:border-gray-700"
                >
                  <span className="text-pink-500 text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              ))}

              <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className="text-xl hover:text-pink-600 dark:hover:text-pink-400 transition"
                >
                  {darkMode ? <FaSun /> : <FaMoon />}
                </button>

                {/* Cart Icon */}
                <div onClick={() => setMenuOpen(false)}>
                  <CartIcon />
                </div>

                {/* Login / Logout */}
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition font-medium"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition font-medium"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
