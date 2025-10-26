import React, { useState } from "react";
import CategoryCard from "../components/CategoryCard";
import Card from "../components/Card"; // Your existing Product Card

const categories = [
  {
    name: "Skin Care",
    description: "Nourish and glow with natural skin care essentials.",
    imageUrl: "/images/skin-care.jpg",
  },
  {
    name: "Makeup",
    description: "Highlight your beauty with premium makeup products.",
    imageUrl: "/images/makeup.jpg",
  },
  {
    name: "Hair",
    description: "Style and care for your hair with top-rated products.",
    imageUrl: "/images/hair.jpg",
  },
  {
    name: "Bodycare",
    description: "Relax and rejuvenate with our soothing bodycare range.",
    imageUrl: "/images/bodycare.jpg",
  },
];

// Example product data
const products = [
  { _id: "1", name: "Lipstick", category: "Makeup", price: 15, rating: 4, imageUrl: "/images/lipstick.jpg" },
  { _id: "2", name: "Face Cream", category: "Skin Care", price: 20, rating: 5, imageUrl: "/images/face-cream.jpg" },
  { _id: "3", name: "Shampoo", category: "Hair care", price: 12, rating: 4, imageUrl: "/images/shampoo.jpg" },
  { _id: "4", name: "Body Lotion", category: "Bodycare", price: 18, rating: 5, imageUrl: "/images/body-lotion.jpg" },
];

const CategoriesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleViewCategory = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  // Filter products based on selected category
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {!selectedCategory && (
        <>
          <h2 className="text-2xl font-bold text-center mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <CategoryCard key={cat.name} category={cat} onView={handleViewCategory} />
            ))}
          </div>
        </>
      )}

      {selectedCategory && (
        <>
          <button
            onClick={() => setSelectedCategory(null)}
            className="mb-6 px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            ← Back to Categories
          </button>
          <h2 className="text-2xl font-bold mb-8">{selectedCategory} Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
              <Card key={p._id} product={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CategoriesPage;
