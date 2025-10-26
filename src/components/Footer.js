import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-pink-100 bg-white/70 backdrop-blur-lg shadow-inner">
      <div className="w-[90%] mx-auto flex items-center justify-between px-6 py-3">
        {/* Left: Logo and Text */}
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-2xl font-bold text-pink-600">
            Rare<span className="text-gray-800">You</span>
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Your destination for rare beauty and cosmetics.
          </p>
        </div>

        {/* Center: Navigation */}
        <ul className="flex flex-wrap justify-center gap-6 text-gray-600 text-sm font-medium mb-6 md:mb-0">
          <li>
            <Link href="/" className="hover:text-pink-600 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-pink-600 transition">
              About Us
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:text-pink-600 transition">
              Products
            </Link>
          </li>
          <li>
            <Link href="/blogs" className="hover:text-pink-600 transition">
              Blogs
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-pink-600 transition">
              Contact
            </Link>
          </li>
        </ul>

        {/* Right: Social Icons (external links) */}
        <div className="flex gap-4">
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600 transition">
            <FaFacebookF />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600 transition">
            <FaInstagram />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600 transition">
            <FaTwitter />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-pink-600 transition">
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 border-t border-pink-100 py-4">
        © {new Date().getFullYear()} Rare You. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
