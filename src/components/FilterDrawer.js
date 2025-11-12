"use client";

import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const FilterDrawer = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onApply,
  onReset,
  allCategories,
  allBrands,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        />
        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col py-6 bg-white shadow-xl">
              <div className="px-4 sm:px-6 flex items-start justify-between">
                <h2 className="text-lg font-medium text-gray-900">Product Filters</h2>
                <button
                  type="button"
                  className="relative rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                  onClick={onClose}
                >
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  <span className="sr-only">Close panel</span>
                </button>
              </div>

              <div className="relative mt-6 flex-1 px-4 sm:px-6 overflow-y-auto space-y-6">
                {/* Order By */}
                <div>
                  <h3 className="text-md font-semibold text-gray-700 mb-2">ORDER BY</h3>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => onFilterChange("sortBy", e.target.value)}
                    className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="latest">Latest</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="alphabet">Alphabetical (A-Z)</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-md font-semibold text-gray-700 mb-2">PRICE RANGE</h3>
                  <div className="flex gap-4">
                    <input
                      type="number"
                      placeholder="Min price"
                      value={filters.minPrice}
                      onChange={(e) => onFilterChange("minPrice", e.target.value)}
                      className="border rounded-lg p-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <input
                      type="number"
                      placeholder="Max price"
                      value={filters.maxPrice}
                      onChange={(e) => onFilterChange("maxPrice", e.target.value)}
                      className="border rounded-lg p-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div>
                  <h3 className="text-md font-semibold text-gray-700 mb-2">CATEGORY FILTER</h3>
                  <select
                    value={filters.category}
                    onChange={(e) => onFilterChange("category", e.target.value)}
                    className="border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="">Select Category</option>
                    {allCategories.map((cat) => (
                      <option key={cat._id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                {/* Brands Filter */}
                <div>
                  <h3 className="text-md font-semibold text-gray-700 mb-2">BRANDS FILTER</h3>
                  <div className="space-y-2">
                    {allBrands.map((brand) => (
                      <div key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`brand-${brand}`}
                          value={brand}
                          checked={filters.brands.includes(brand)}
                          onChange={(e) => {
                            const newBrands = e.target.checked
                              ? [...filters.brands, brand]
                              : filters.brands.filter((b) => b !== brand);
                            onFilterChange("brands", newBrands);
                          }}
                          className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                        />
                        <label htmlFor={`brand-${brand}`} className="ml-3 text-sm text-gray-700">
                          {brand}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between p-4 border-t border-gray-200">
                <button
                  onClick={onApply}
                  className="px-6 py-2 bg-pink-600 text-white rounded-lg shadow hover:bg-pink-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  Apply Filters
                </button>
                <button
                  onClick={onReset}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterDrawer;
