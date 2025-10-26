"use client";

import React from "react";

const CategorySkeleton = () => {
  return (
    <div className="border rounded-lg p-4 bg-white overflow-hidden relative">
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer"></div>

      {/* Image placeholder */}
      <div className="w-full h-24 bg-gray-300 rounded mb-2 relative z-10"></div>
      {/* Name placeholder */}
      <div className="h-4 bg-gray-300 rounded w-3/4 relative z-10"></div>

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

export default CategorySkeleton;
