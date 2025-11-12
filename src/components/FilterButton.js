"use client";

import React from "react";
import { FiFilter } from "react-icons/fi";

const FilterButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg shadow hover:bg-pink-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
    >
      <FiFilter className="text-xl" />
      <span>Filters</span>
    </button>
  );
};

export default FilterButton;
