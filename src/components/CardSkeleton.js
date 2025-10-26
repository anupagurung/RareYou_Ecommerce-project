"use client";

import React from "react";

const CardSkeleton = () => {
  return (
    <div className="border rounded-lg p-4 bg-white overflow-hidden relative">
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>

      {/* Image placeholder */}
      <div className="w-full h-40 bg-gray-300 rounded mb-4 relative z-10"></div>
      {/* Name placeholder */}
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2 relative z-10"></div>
      {/* Price placeholder */}
      <div className="h-4 bg-gray-300 rounded w-1/2 relative z-10"></div>
      {/* Button placeholder */}
      <div className="h-8 bg-gray-300 rounded w-full mt-4 relative z-10"></div>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default CardSkeleton;
