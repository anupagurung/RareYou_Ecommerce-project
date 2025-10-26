// src/components/ToastMessage.js
import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function ToastMessage({ message, type, duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  const icon = type === 'success' ? <CheckCircle2 size={20} /> : null; // You could add an error icon too

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-4 left-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 transition-all duration-300 ease-out z-50 animate-fadeInUp`}>
      {icon}
      <span>{message}</span>
      <button onClick={() => { setIsVisible(false); if (onClose) onClose(); }} className="ml-2 -mr-2 p-1 rounded-full hover:bg-white hover:bg-opacity-20 transition">
        <X size={18} />
      </button>
    </div>
  );
}