// src/app/products/page.js
"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { getProducts } from "../../api/products";
import Card from "../../components/card";
import CardSkeleton from "../../components/CardSkeleton";
import CategoryCard from "../../components/CategoryCard";
import CategorySkeleton from "../../components/CategorySkeleton";
import FilterButton from "../../components/FilterButton";
import FilterDrawer from "../../components/FilterDrawer";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    searchQuery: "",
    sortBy: "latest",
    minPrice: "",
    maxPrice: "",
    category: "",
    brands: [],
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const allBrands = useMemo(() => {
    const brandsSet = new Set(products.map((product) => product.brand));
    return Array.from(brandsSet).filter(Boolean).sort();
  }, [products]);

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        const allProducts = data.data.products || [];
        setProducts(allProducts);
        setFilteredProducts(allProducts);

        setCategories([
          { _id: 1, name: "Skincare", imageUrl: "/images/skincare.jpg", description: "Skincare products" },
          { _id: 2, name: "Makeup", imageUrl: "/images/makeup.jpg", description: "Makeup products" },
          { _id: 3, name: "Haircare", imageUrl: "/images/haircare.jpg", description: "Haircare products" },
          { _id: 4, name: "Fragrance", imageUrl: "/images/fragrance.jpg", description: "Fragrance products" },
        ]);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCategoryView = useCallback((categoryName) => {
    const updatedFilters = {
      ...filters,
      category: categoryName,
      searchQuery: "",
    };
    setFilters(updatedFilters);
    setAppliedFilters(updatedFilters);
    setFilterDrawerOpen(false);
  }, [filters]);

  const handleFilterChange = useCallback((filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  }, []);

  const handleApplyFilters = useCallback(() => {
    setAppliedFilters(filters);
    setFilterDrawerOpen(false);
  }, [filters]);

  const handleResetFilters = useCallback(() => {
    const defaultFilters = {
      searchQuery: "",
      sortBy: "latest",
      minPrice: "",
      maxPrice: "",
      category: "",
      brands: [],
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  }, []);

  // Apply filters to products
  useEffect(() => {
    let tempProducts = [...products];

    if (appliedFilters.searchQuery) {
      tempProducts = tempProducts.filter((p) =>
        p.name.toLowerCase().includes(appliedFilters.searchQuery.toLowerCase())
      );
    }

    if (appliedFilters.category) {
      tempProducts = tempProducts.filter((p) => p.category === appliedFilters.category);
    }

    if (appliedFilters.brands.length > 0) {
      tempProducts = tempProducts.filter((p) => appliedFilters.brands.includes(p.brand));
    }

    if (appliedFilters.minPrice !== "") {
      tempProducts = tempProducts.filter((p) => p.price >= parseFloat(appliedFilters.minPrice));
    }
    if (appliedFilters.maxPrice !== "") {
      tempProducts = tempProducts.filter((p) => p.price <= parseFloat(appliedFilters.maxPrice));
    }

    if (appliedFilters.sortBy === "alphabet") {
      tempProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (appliedFilters.sortBy === "price-asc") {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (appliedFilters.sortBy === "price-desc") {
      tempProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(tempProducts);
  }, [products, appliedFilters]);

  return (
    <div className="p-6">
      {/* Search and Filter Button */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Search products..."
          value={filters.searchQuery}
          onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
          className="border rounded-lg p-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <FilterButton onClick={() => setFilterDrawerOpen(true)} />
      </div>

      {/* Products Grid */}
      <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => <CardSkeleton key={idx} />)}
        </div>
      ) : filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => <Card key={product._id} product={product} />)}
        </div>
      )}

      {/* Categories */}
      <h2 className="text-2xl font-semibold mb-4 mt-12 text-center">Categories</h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, idx) => <CategorySkeleton key={idx} />)
            : categories.map((cat) => (
                <CategoryCard key={cat._id} category={cat} onView={handleCategoryView} />
              ))}
        </div>
      </div>

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
        allCategories={categories}
        allBrands={allBrands}
      />
    </div>
  );
};

export default ProductsPage;
