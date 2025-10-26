// app/(auth)/layout.js
import React from "react";

export const metadata = {
  title: "Rare You - Authentication",
};

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-white to-purple-100 p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-pink-600">Welcome to Rare You</h1>
        <p className="text-gray-700 text-lg mt-2">
          Make yourself confident and practice self-love 💖
        </p>
      </header>

      <main className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {children}
      </main>
    </div>
  );
}
