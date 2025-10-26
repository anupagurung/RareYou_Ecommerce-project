"use client"; // error.js must be a client component

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 px-4 text-center">
      {/* Error Icon */}
      <div className="text-pink-600 text-8xl mb-6">⚠️</div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Something Went Wrong
      </h1>

      {/* Error Message */}
      <p className="text-gray-500 max-w-md mb-6">
        An unexpected error has occurred. You can try to go back to the home page or refresh the page.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition"
        >
          Retry
        </button>
        <Link
          href="/"
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition"
        >
          Home
        </Link>
      </div>

      {/* Decorative Line */}
      <div className="mt-12 w-48 h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 rounded-full shadow" />
    </div>
  );
}
