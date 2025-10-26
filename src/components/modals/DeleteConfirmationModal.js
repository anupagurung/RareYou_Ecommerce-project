// src/components/modals/DeleteConfirmationModal.js
import React from 'react';
import { X, CircleAlert } from 'lucide-react';

export default function DeleteConfirmationModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={24} />
        </button>

        {/* Alert Icon */}
        <div className="flex justify-center mb-6">
          <CircleAlert size={64} className="text-red-500" />
        </div>

        {/* Message */}
        <p className="text-center text-xl font-semibold text-gray-800 mb-8">
          Are you sure you want to delete this product?
        </p>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-red-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-red-700 transition shadow-md flex-1"
          >
            Yes, I'm sure
          </button>
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-800 font-semibold px-6 py-3 rounded-xl hover:bg-gray-300 transition shadow-md flex-1"
          >
            No, cancel
          </button>
        </div>
      </div>
    </div>
  );
}