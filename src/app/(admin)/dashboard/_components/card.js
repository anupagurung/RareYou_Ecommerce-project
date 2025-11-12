'use client';

import { motion } from "framer-motion";

export default function Card({ title, value, icon: Icon, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className="flex items-center justify-between p-5 rounded-xl shadow-sm border bg-white"
    >
      <div>
        <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold mt-1 text-gray-800">{value}</p>
      </div>
      <div className={`p-3 rounded-full text-white ${color}`}>
        <Icon size={24} />
      </div>
    </motion.div>
  );
}
