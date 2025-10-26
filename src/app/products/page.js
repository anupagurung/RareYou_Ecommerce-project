"use client";

import React, { useEffect, useState } from "react";
import { getProducts } from "../../api/products";
import Card from "../../components/card";
import CardSkeleton from "../../components/CardSkeleton";
import CategoryCard from "@/components/CategoryCard";
import CategorySkeleton from "@/components/CategorySkeleton";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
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
    }
    fetchData();
  }, []);

  const handleCategoryView = (categoryName) => {
    const filtered = products.filter(
      (product) => product.category === categoryName
    );
    setFilteredProducts(filtered);
    setSearchQuery("");
  };

  useEffect(() => {
    let tempProducts = [...products];

    if (searchQuery) {
      tempProducts = tempProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortOption === "alphabet") {
      tempProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "price-asc") {
      tempProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      tempProducts.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(tempProducts);
  }, [searchQuery, sortOption, products]);

  return (
    <div className="p-6">
      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded-lg p-2 w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border rounded-lg p-2 w-full sm:w-1/4 focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="">Sort By</option>
          <option value="alphabet">Alphabetical</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Products Section */}
      <h2 className="text-2xl font-semibold mb-4">Featured Products</h2>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <CardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product._id} product={product} />
          ))}
        </div>
      )}

      {/* Categories Section */}
      <h2 className="text-2xl font-semibold mb-4 mt-12 text-center">Categories</h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <CategorySkeleton key={idx} />
              ))
            : categories.map((category) => (
                <CategoryCard
                  key={category._id}
                  category={category}
                  onView={handleCategoryView}
                />
              ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
