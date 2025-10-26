"use client";

import { useState, useEffect } from "react";
import {
  Tag, // For Product Name
  DollarSign, // For Price
  Truck, // For Stock Quantity
  AlignLeft, // For Product Description
  List, // For Select Category
  Star, // For Rating
  Image as ImageIcon, // For Choose Product Image
  ChevronDown, // <--- ADDED THIS IMPORT
} from "lucide-react";

export default function EditProduct({ product, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    category: "",
    rating: 0, // Added rating field
    // imageUrl: "", // We will handle image differently now with a file input
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(product?.imageUrl || ""); // For displaying image preview

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        price: product.price || "",
        stock: product.stock || "",
        description: product.description || "",
        category: product.category || "",
        rating: product.rating || 0, // Initialize rating
      });
      setPreviewImage(product.imageUrl || "");
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (newRating) => {
    setFormData({ ...formData, rating: newRating });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setPreviewImage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productDataToSubmit = new FormData();
    for (const key in formData) {
      productDataToSubmit.append(key, formData[key]);
    }
    if (selectedFile) {
      productDataToSubmit.append("productImage", selectedFile); // Append the actual file
    } else if (product?.imageUrl && !selectedFile) {
      // If no new file selected but an existing image URL exists, keep it
      productDataToSubmit.append("imageUrl", product.imageUrl);
    }

    if (onSubmit) await onSubmit(productDataToSubmit);
  };

  const categories = [
    "Skincare",
    "Haircare",
    "Makeup",
    "Fragrance",
    "Tools",
    "Other",
  ]; // Example categories

  return (
    <div className="flex justify-center items-center py-10 bg-gray-50 min-h-screen">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Edit Product</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Top Row: Product Name, Price, Stock Quantity */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Product Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Product Name"
                required
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <Tag
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>

            {/* Price */}
            <div className="relative">
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                required
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <DollarSign
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>

            {/* Stock Quantity */}
            <div className="relative">
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Stock Quantity"
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <Truck
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          {/* Product Description */}
          <div className="relative">
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Product Description"
              rows="5"
              className="w-full border border-gray-300 p-3 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-y"
            />
            <AlignLeft
              size={20}
              className="absolute left-3 top-4 text-gray-400"
            />
          </div>

          {/* Select Category */}
          <div className="relative">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 pl-10 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="" disabled>
                Select Category
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <List
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <ChevronDown // This was the missing import!
              size={20}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-md font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((starIndex) => (
                <Star
                  key={starIndex}
                  size={24}
                  className={`cursor-pointer ${
                    starIndex <= formData.rating
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                  onClick={() => handleRatingChange(starIndex)}
                />
              ))}
            </div>
          </div>

          {/* Choose Product Image */}
          <div className="relative border border-gray-300 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:border-teal-500">
            <input
              type="file"
              name="productImage"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="flex items-center gap-3">
              <ImageIcon size={20} className="text-gray-400" />
              <span className="text-gray-600">
                {selectedFile ? selectedFile.name : "Choose Product Image"}
              </span>
            </div>
            {/* Display "Change" if there's an existing image or "Upload" if new file selected */}
            <span className="text-teal-600 font-medium">
                {selectedFile || previewImage ? "Change" : "Upload"}
            </span>
          </div>

          {/* Image Preview */}
          {previewImage && (
            <div className="flex justify-center mt-4">
              {/* Using a regular img tag for local file URLs / existing external URLs */}
              <img
                src={previewImage}
                alt="Product Preview"
                width={150}
                height={150}
                className="object-cover rounded-lg shadow-md border border-gray-200"
              />
            </div>
          )}

          {/* Add Product Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-600 text-white text-lg font-semibold px-8 py-3 rounded-lg shadow-md transition-all"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}