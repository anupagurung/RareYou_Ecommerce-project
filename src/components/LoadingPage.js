"use client";

import React from "react";

const LoadingPage = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white animate-fadeIn">
      

      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mb-4"></div>

      {/* Loading Text */}
      <p className="text-gray-700 text-lg font-medium">Loading, please wait...</p>

      {/* Tailwind Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default LoadingPage;
